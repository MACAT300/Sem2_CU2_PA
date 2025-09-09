import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/
import { getCourses } from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */
  const [courses, setCourses] = useState([]);
  const [category, setCategory] = useState([]);
  const [difficulty, setDifficulty] = useState("");
  const [price, setPrice] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [sort, setSort] = useState("");
  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */

  useEffect(() => {
    getCourses(searchKeyword, category, difficulty, price, sort).then(
      (data) => {
        setCourses(data);
      }
    );
  }, [searchKeyword, category, difficulty, price, sort]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchKeyword(value);
    if (value === "") {
      getCourses().then((data) => {
        setCourses(data);
      });
    } else {
      GetCoursesBySearch(value).then((data) => {
        setCourses(data);
      });
    }
  };

  const handleCategories = (newCategories) => {
    setCategory(newCategories);

    if (newCategories === "all") {
      getCourses().then((data) => {
        setCourses(data);
      });
    } else {
      GetCoursesByCategory(newCategories).then((data) => {
        setCourses(data);
      });
    }
  };

  const handledifficulty = (newdifficulty) => {
    setDifficulty(newdifficulty);

    if (newdifficulty === "all") {
      getCourses().then((data) => {
        setCourses(data);
      });
    } else {
      GetCoursesByDifficulty(newdifficulty).then((data) => {
        setCourses(data);
      });
    }
  };

  const handlePrice = (newPrice) => {
    setPrice(newPrice);

    if (newPrice === "all") {
      getCourses().then((data) => {
        setCourses(data);
      });
    } else {
      GetCoursesByPrice(newPrice).then((data) => {
        setCourses(data);
      });
    }
  };

  const handleSorting = (newSort) => {
    setSort(newSort);
    if (newSort === "") {
      getCourses().then((data) => {
        setCourses(data);
      });
    } else {
      GetCoursesSorted(newSort).then((data) => {
        setCourses(data);
      });
    }
  };

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
      <input
        type="text"
        placeholder="data"
        value={searchKeyword}
        onChange={handleSearchChange}
      />
      <select value={sort} onChange={(e) => handleCategories(e.target.value)}>
        <option value="">All Categories</option>
        <option value="title">Computer Science</option>
        <option value="rating">Web Developmentg</option>
        <option value="rating">Data Science</option>
        <option value="rating">Mobile Development</option>
      </select>
      <select value={sort} onChange={(e) => handledifficulty(e.target.value)}>
        <option value="">All Difficulties</option>
        <option value="title">easy</option>
        <option value="rating">hard</option>
        <option value="rating">medium</option>
      </select>
      <select value={sort} onChange={(e) => handlePrice(e.target.value)}>
        <option value="">All Prices</option>
        <option value="title">free</option>
        <option value="rating">paid</option>
      </select>
      <select value={sort} onChange={(e) => handleSorting(e.target.value)}>
        <option value="">No Sorting</option>
        <option value="title">Sort by Title</option>
        <option value="rating">Sort by Rating</option>
      </select>

      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}
      <div className="card-container">
        {courses.length > 0 ? (
          courses.map((course) => (
            <div className="card" key={course}>
              <h1>{course.category}</h1>
              <h3>{course.title}</h3>
              <h3>{course.difficulty}</h3>
              <h4>Price:{course.price}</h4>
            </div>
          ))
        ) : (
          <h1>No courses found</h1>
        )}
      </div>
    </div>
  );
}

export default App;
