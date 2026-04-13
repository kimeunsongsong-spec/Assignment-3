document.addEventListener("DOMContentLoaded", function () {
  const workBtn = document.getElementById("work-btn");
  //
  const tabFolder = document.getElementById("tabs");
  //Target ALL indiviudal tabs
  const tabs = document.querySelectorAll(".tab");
  
  console.log(tabs)
    console.log(workBtn);
    console.log(tabs);

  workBtn.addEventListener("click", function (e) {
  e.preventDefault();
  tabFolder.classList.toggle('active');
  
  //Target all individual tabs, and toggle the active class for each.
  tabs.forEach(function (tab) {
    tab.classList.toggle("active")
  })

  console.log("AFTER:", tabs.className);

  setTimeout(() => {
    console.log("LATER:", tabs.className);
  }, 100);
});
})
