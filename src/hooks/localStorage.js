
const localKey = 'ReactTodoAppData';
const initialValue = { todos: [], isDarkMode: true };
export function useLocalStorage() {
     
        try {
            const item = window.localStorage.getItem(localKey);
            if(!item){
                window.localStorage.setItem(localKey, JSON.stringify(initialValue));
                return initialValue;
            }
            else{
              return  JSON.parse(item) 
            }

            
        } catch (error) {
            console.log(error);
            return initialValue;
        }
    ;}


export function setLocalStorage(key,value) {
     const currentData = useLocalStorage();
    try {
        if(key !== 'todos' && key !== 'isDarkMode') return;
        if(!key || value === undefined || value.length < 1) return;
        if(key === 'todos'){
            currentData.todos.push(value);
            window.localStorage.setItem(localKey, JSON.stringify(currentData));    
            return;
        }
        if(key === 'isDarkMode'){
           
            currentData.isDarkMode = value;
            window.localStorage.setItem(localKey, JSON.stringify(currentData));    
            return;
        }
        
    } catch (error) {
        console.log(error);
    }   }