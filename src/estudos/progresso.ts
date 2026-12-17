// Persistência local do progresso da trilha de estudos.
// IndexedDB: o progresso fica no navegador de quem acessa, sem servidor.

export type RegistroProgresso = {
  id: string
  concluido: boolean
  atualizadoEm: string
}

const DB_NOME = 'victor-trilha-estudos'
const DB_VERSAO = 1
const STORE = 'progresso-dias'

function abrirBanco(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const pedido = indexedDB.open(DB_NOME, DB_VERSAO)
    pedido.onupgradeneeded = () => {
      const db = pedido.result
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' })
      }
    }
    pedido.onsuccess = () => resolve(pedido.result)
    pedido.onerror = () => reject(pedido.error)
  })
}

export async function carregarProgresso(): Promise<Map<string, RegistroProgresso>> {
  const db = await abrirBanco()
  return new Promise((resolve, reject) => {
    const transacao = db.transaction(STORE, 'readonly')
    const pedido = transacao.objectStore(STORE).getAll()
    pedido.onsuccess = () => {
      const registros = pedido.result as RegistroProgresso[]
      resolve(new Map(registros.map((registro) => [registro.id, registro])))
    }
    pedido.onerror = () => reject(pedido.error)
    transacao.oncomplete = () => db.close()
  })
}

export async function salvarDia(id: string, concluido: boolean): Promise<RegistroProgresso> {
  const registro: RegistroProgresso = {
    id,
    concluido,
    atualizadoEm: new Date().toISOString(),
  }
  const db = await abrirBanco()
  return new Promise((resolve, reject) => {
    const transacao = db.transaction(STORE, 'readwrite')
    transacao.objectStore(STORE).put(registro)
    transacao.oncomplete = () => {
      db.close()
      resolve(registro)
    }
    transacao.onerror = () => reject(transacao.error)
  })
}
