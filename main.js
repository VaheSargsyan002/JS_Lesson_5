const headerBtn = document.getElementById("fetch-header");
const noHeaderBtn = document.getElementById("fetch-no-header");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

function waitOneSecond() {
  return new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });
}

function clearData() {
  results.textContent = "";
}

function showUsers(names) {
  clearData();

  const ul = document.createElement("ul");

  names.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    ul.appendChild(li);
  });

  results.appendChild(ul);
  console.log("Done.");
}

const fetchFromApi = async (useHeader = false) => {
  statusText.textContent = "Loading...";
  clearData();
  console.log("Fetching users...");

  await waitOneSecond();

  let response;

  try {
    if (useHeader) {
      response = await fetch("https://reqres.in/api/users", {
        method: "GET",
        headers: {
          "x-api-key": "reqres_532d6f70fc9e483cb81c7d2109d64493"
        }
      });
    } else {
      response = await fetch("https://reqres.in/api/users", {
        method: "GET"
      });
    }
  } catch (error) {
    console.log(error);
    console.log("Request failed");
    statusText.textContent = "No Users";
    return;
  }

  console.log("im here");

  if (!response.ok) {
    console.log("Request failed");
    statusText.textContent = "No Users";
    return;
  }

  const res = await response.json();

  if (!res.data || res.data.length === 0) {
    console.log("No data found");
    statusText.textContent = "";
    return;
  }

  console.log(res);

  const fullNames = res.data.map((user) => {
    return user.first_name + " " + user.last_name;
  });

  showUsers(fullNames);
  statusText.textContent = "";
};

headerBtn.addEventListener("click", () => {
  fetchFromApi(true);
});

noHeaderBtn.addEventListener("click", () => {
  fetchFromApi(false);
});