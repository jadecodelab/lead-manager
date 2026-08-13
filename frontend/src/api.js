const BASE_URL = '/api/leads';

async function handleResponse(response) {
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || 'Request failed');
  }

  return data;
}

export async function getLeads(status) {
  const url = status ? `${BASE_URL}?status=${encodeURIComponent(status)}` : BASE_URL;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function createLead(lead) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  });
  return handleResponse(response);
}

export async function updateLead(id, updates) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleResponse(response);
}

export async function deleteLead(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
