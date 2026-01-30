const clients = new Map(); 
// Map<orderId, Set<res>>

// *============================================|| SSE Clients Utility ||============================================* //
export const addClient = (orderId, res) => {
  if (!clients.has(orderId)) {
    clients.set(orderId, new Set());
  }
  clients.get(orderId).add(res);
};

// *============================================|| Remove SSE Client ||============================================* //
export const removeClient = (orderId, res) => {
  if (!clients.has(orderId)) return;

  clients.get(orderId).delete(res);

  if (clients.get(orderId).size === 0) {
    clients.delete(orderId);
  }
};

// *============================================|| Send Event to Clients ||============================================* //
export const sendEventToClients = (orderId, data) => {
  if (!clients.has(orderId)) return;

  for (const client of clients.get(orderId)) {
    client.write(`data: ${JSON.stringify(data)}\n\n`);

    // Auto-close if Delivered or Cancelled
    if (["Delivered", "Cancelled"].includes(data.status)) {
      client.end();                // close SSE connection
      removeClient(orderId, client);
    }
  }
};

