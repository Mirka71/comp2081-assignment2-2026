// get all the tabs using #riverTab list
const getTabList = document.querySelectorAll('#riverTab button')

// loop through tabs
getTabList.forEach(loopEl => {
  const tabTrigger = new bootstrap.Tab(loopEl)

  // using event listener to activate tabs
  loopEl.addEventListener('click', event => {
    event.preventDefault()
    tabTrigger.show()
  })
})