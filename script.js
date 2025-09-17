
/**ENUNCIADO 
 * 
 * --A. Quieres  una aplicacion en la que puedas añadir tareas se pinten en el DOM Y se guarden en el local storage. un formulario para añadir tareas de modo que cuando se mande el formulario 
 * se añada la tarea, se guarde en localStorage y se pinte en le dom 
 * 
 * -- B. Que cuando se cargue la pagina se carguen las tareas que ya haya en el dom y se pinten en eldom 
 
 --C. funciones para eliminar  la terea pintada  y para eliminar del local storage
 * de modo que cuando se pulse el boton se eliminen 

 -
 *  CUIDADO O SE TE OLDIVA 

 * --limpiar los input.value="";
 
 * ---event.preventDefault()
 * 
 * --identificar por li por  un id que sea el texto de la tarea  puede dar problemas 
 * en el momento  en que una tarea se repita. Habra un id repetid y eso generara un error 
 * 
*/

/**PRIMERO te tienes que traer las tareas que ya  esten en el localstorage  y las guardas en el array. Si  no hay, el array estara vacio  */



const arrayTareas=  JSON.parse(localStorage.getItem('arrayTareas')) || [];


/**FUNCION que pinta en el DOM las tareas que estan guardadas en LOCALSTORAGE 
 *      las tareas estan guardadas en un array en local Storage que hemos recuperado arriba
 */
const renderTask = ()=>{

    const ul = document.querySelector('#task-list');
        
    if(arrayTareas.length!==0){

        arrayTareas.forEach( (task)=>{
            const li = document.createElement('li');
            
            //expression regular para reemplazar whitespace ( incluye espacios en blanco \t \n \r, esto es, no solo espacio en blanco ) por "".
            li.innerHTML =` 
                <p> ${task}</p>
            `
            ul.appendChild(li);
        })
    }
    
}
//cuando la pagina se cargue se pintan las tareas que ya estan en LocalStorage 
document.addEventListener('DOMContentLoaded',(ev)=>{
    renderTask();
})



/**Funcion para añadir tareas  al array y renderizar la tarea en el dom  */
const addTask = ()=>{
   
    const form = document.querySelector('#task-form-container>form')
    //recupero el form

            /**evento submit del formulario  se activa cuando se pulsa el button o cuando se pulsa enter en el input  */
            
    form.addEventListener('submit',(event)=>{

        event.preventDefault(); //la ia me dice que añada esta linea 

        //hay que usar esta linea porque   por defecto, los formularios recargan la página al enviarse.
        /**¿Qué pasa si NO usas preventDefault()?
            Aunque tú agregues tareas al array y las renderices en el DOM...
            Al enviarse el formulario, la página se recarga automáticamente.
            Entonces nunca ves el resultado, porque se borra todo. */

        //RECUPERO LA TAREA

        const input = document.querySelector('form #task');
        //recupero el input 
        const tarea = input.value.trim();
         //guardo el valor del input en una variable  y uso trim para recortar los espacios en blanco al principio y al final 

         if(tarea===""){
            return 
         }

         //GUARDO LOS CAMBIOS EN EL ARRAY
         //meto la tarea en el array
         arrayTareas.push(tarea);

         /**como ha habido cambios en el array, llamo a mi funcion para 
          * guardar el array en localStorage 
          */
         storeTaskInLocalStorage(arrayTareas);


         //pinto la tarea en el ul .Lo recupero , creo el li y le doy contenido
         const ul = document.querySelector('#task-list');
         const li= document.createElement('li');
        
         li.id=tarea.replace(/\s+/g, '');
            /**a cada li le pone el id con la tarea y uso esa linea para eliminar los especios en blanco en el medio , para que asi el id sea valido, y no tenga espacios en blanco 
             * 'hacerlacompra y no ' hacer al compra'
             */
         li.innerHTML=`
         
            <p> ${tarea}</p>
         `
        ul.appendChild(li);

        input.value=""; //hay que limpiar el input 
        /*Cuando alguien añade una tarea y pulsa Enter o hace clic en “Agregar”, espera que el campo de entrada se vacíe automáticamente para poder escribir otra tarea sin tener que borrar el texto anterior manualmente*/ 
    })
}
addTask();


/*funcion para guardar en localStorage el array tareas. Recibe un array 
, mi array de tareas. Pero los objetos y los arrays sabes que no los puedes guardar asi en local storage. Tienes que convertirlos a una cadena JSON con 
stringify
 */

const storeTaskInLocalStorage =(tasks)=>{
    localStorage.setItem('arrayTareas',JSON.stringify(tasks));
}


//ELIMINAR TAREAS 

//funcion para eliminar la tarea pintada en el DOM 
 const removeTaskFromDOM =(task)=>{
    const liTaskToRemove = document.querySelector(`#${task}`);
            /**al crear los li les he dado un id con el nombre de la tarea. Ahora recupero ese li para eliminarlo */
    
    if(liTaskToRemove){ //recuerda querySelector si no encuentra algo devuelve null y null es falsy
         liTaskToRemove.remove();
    }else{
        alert('No se encontro la tarea en el DOM')
        return; 
    }
 }


 /**funcion para eliminar tareas de localStorage. con localStorage eliminas una clave  dentro del local storage. En local Storage se guada como un string  tu array. loque implica que no puedes elimninar un posicion de tu array directamente con localStorage.removeItem()
  * localStorage.removeItem(array[1]) no funciona
   */
 const removeTaskFromLocalStorage=(task)=>{

    /**Obtenemos el indice de la tarea, lo eliminamos del array  y guardadamos el  array tras los cambios  en en el localStorage 
    */
    if(arrayTareas.includes(task)){
        
        const indexTask= arrayTareas.indexOf(task);
            //indexOf si no encuentra nada devuelve -1
        if(indexTask!==-1){
            arrayTareas.splice(indexTask,1);
            localStorage.setItem('arrayTareas',JSON.stringify(arrayTareas));
            //o puedo llamar a la funcion storeTaskInLocalStorage(arrayTareas);
        }
    }else{
        alert('No se encuentra la tarea');
        return; 
    }
 }


 const btnRemoveTask =  document.querySelector('#btnRemoveTask');
    //recupero el button 
 btnRemoveTask.addEventListener('click',(event)=>{

    const taskToRemove= document.querySelector('#taskToRemove').value.trim().replace(/\s+/g, '')
    //recupero el valor del input dentro del div que tiene el button de eliminar.  solo el valor y uso trim para eliminar espacios en blanco al principio y al final  y tambien son replace elimino los espacio en blanco del medio

    if(taskToRemove ===""){
        alert('Indica una tarea a eliminar')
        return;
    }
    removeTaskFromDOM(taskToRemove);
    removeTaskFromLocalStorage(taskToRemove);
   
    const inputRemove = document.querySelector('#taskToRemove');
    inputRemove.value="";

   
 })


 