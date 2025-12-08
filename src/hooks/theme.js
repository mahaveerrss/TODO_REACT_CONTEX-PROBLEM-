 

function theme(isDarkMode) {
   let DarkTheme = 'bg-[#171717] border-[#999999] text-white transition-colors duration-300'
   let LightTheme = 'bg-white border-[#999999] text-black transition-colors duration-300'
   
   
   return isDarkMode ? DarkTheme : LightTheme
}

export default theme
