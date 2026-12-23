import {
  searchFacilities,
  getNearbyFacility,
  getFacilityDetail,
} from "./api";

async function testAPI() {
  try {
    // Tes pencarian fasilitas
    const search = await searchFacilities("");
    console.log("SEARCH:", search);

    // Tes fasilitas terdekat
    const nearby = await getNearbyFacility(
      "faskes",
      -6.2,
      106.8
    );
    console.log("NEARBY:", nearby);

    // Tes detail fasilitas
    const detail = await getFacilityDetail(1);
    console.log("DETAIL:", detail);

  } catch (error) {
    console.error("API ERROR:", error);
  }
}

testAPI();