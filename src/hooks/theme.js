 

function theme(isDarkMode) {
   let DarkTheme = 'bg-gray-800 text-white'
   let LightTheme = 'bg-white text-black'
   
   
   return isDarkMode ? DarkTheme : LightTheme
}

export default theme
