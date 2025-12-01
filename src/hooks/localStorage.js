
const localKey = 'ReactTodoAppData';
const initialValue = {user: 'Demo', todos: [], isDarkMode: true };
export default function useLocalStorage() {
     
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
        
        // !!!!! ALLOWED KEYS ONLY !!!!!!!
        
        if(key !== 'todos' && key !== 'isDarkMode' && key !== 'user') return;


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
        if(key === 'user'){         
            currentData.user = value ;
            window.localStorage.setItem(localKey, JSON.stringify(currentData));    
            return;
        }
        
    } catch (error) {
        console.log(error);
    }   }