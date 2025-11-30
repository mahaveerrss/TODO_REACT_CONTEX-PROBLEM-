 

function theme(isDarkMode) {
   let DarkTheme = 'bg-gray-800 border-gray-700 text-white transition-colors duration-300'
   let LightTheme = 'bg-white border-black text-black transition-colors duration-300'
   
   
   return isDarkMode ? DarkTheme : LightTheme
}

export default theme
