import { API_URL } from "./config";

async function call(method, params, data) {
  const url = new URL(API_URL);
  url.searchParams.set("method", method);
  if (params) {
    Object.entries(params).forEach(([key, value]) =>
      url.searchParams.set(key, value),
    );
  }

  const options = { method: data ? "POST" : "GET" };
  if (data) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("Не удалось выполнить операцию");
  }
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const loadTickets = () => call("allTickets");
export const loadTicket = (id) => call("ticketById", { id: id });
export const createTicket = (data) => call("createTicket", null, data);
export const updateTicket = (id, data) => call("updateById", { id: id }, data);
export const removeTicket = (id) => call("deleteById", { id: id });
