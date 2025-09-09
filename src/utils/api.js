import axios from "axios";
import { API_URL } from "./constants";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/

export async function getCourses(
  searchKeyword = "",
  category = "all",
  difficulty = "",
  price = "",
  sort = ""
) {
  const response = await axios.get(
    `${API_URL} ` +
      "courses" +
      (searchKeyword === "" ? "" : "&searchKeyword=" + searchKeyword) +
      (category === "all" ? "" : "&category=" + category) +
      (difficulty === "" ? "" : "&difficulty=" + difficulty) +
      (price === "" ? "" : "&price=" + price) +
      (sort === "" ? "" : "&sort=" + sort)
  );
  return response.data;
}

// export const GetCategories = async () => {
//   const response = await axios.get(API_URL + "categories");
//   return response.data;
// };

// export const GetDifficulties = async () => {
//   const response = await axios.get(API_URL + "difficulties");
//   return response.data;
// };

// export const GetPrices = async () => {
//   const response = await axios.get(API_URL + "prices");
//   return response.data;
// };

// export async function getCoursesSorted(sort) {
//   let url = API_URL + "courses";
//   if (sort) {
//     url += `?sort=${sort}`;
//   }
//   const response = await axios.get(url);
//   return response.data;
// }
