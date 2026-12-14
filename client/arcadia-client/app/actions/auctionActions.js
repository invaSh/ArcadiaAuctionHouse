import { fetchWrapper } from "@/lib/fetchWrapper";

export async function createAuction(data) {
  return await fetchWrapper.post("auctions", data);
}
export async function editAuction(data) {
  return await fetchWrapper.put(`auctions/${data.id}`, data);
}

export async function getDetailedView(id) {
  return await fetchWrapper.get(`auctions/${id}`);
}

export async function deleteAuction(id) {
  return await fetchWrapper.del(`auctions/${id}`);
}

export async function getAllAuctions() {
  return await fetchWrapper.get("auctions");
}

export async function getUpcomingAuctions() {
  const result = await fetchWrapper.get("auctions/upcoming");
  // The API answers 404 when there are none; callers expect an array.
  return Array.isArray(result) ? result : [];
}

export async function updateBanner(id, auctionId) {
  const body = { auctionId };

  return await fetchWrapper.put(`auctions/update-banner/${id}`, body);
}

export async function getAllBanners() {
  return await fetchWrapper.get("auctions/update-banner");
}

export async function getPaginatedAuctions(page) {
  const allAcc = await fetchWrapper.get("auctions");
  const pageSize = 5;
  const pageNumber = page || 1;
  const startIndex = (pageNumber - 1) * pageSize;
  const paginatedAuctions = allAcc.auctions.slice(
    startIndex,
    startIndex + pageSize
  );

  return{
    paginatedAuctions,
    totalPages: Math.ceil(allAcc.auctions.length / pageSize),
    currentPage: pageNumber
  }
}
