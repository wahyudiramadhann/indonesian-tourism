document.addEventListener("DOMContentLoaded", () => {
  const copyright = document.querySelector(".copyright");
  if (copyright) copyright.textContent = `© ${new Date().getFullYear()} Indonesian Tourism. All Rights Reserved.`;
  console.log("Indonesian Tourism Website Loaded");
});
