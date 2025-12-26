const container = document.querySelector('#container');
function createGrid(size)
{
    container.innerHTML='';
    squaresize=960/size;
    for(i=0;i<size*size;i++)
        {
            
            const grid=document.createElement('div');
            grid.classList.add('grid');
            grid.style.height=`${squaresize}px`;
            grid.style.width=`${squaresize}px`;
            grid.addEventListener('mouseenter',()=>{
                grid.style.backgroundColor='black';
            });
            container.appendChild(grid);
            
    }

    
}
function promptuser(){
    const button=document.querySelector('#reset');
    button.addEventListener('click',()=>{
    let size=prompt("Enter the number of squares per side for the new grid (max 100): ");
    size=Number(size);
    if(size>0 && size<=100)
    {
        createGrid(size);
    }
    else
    {
        alert("Invalid input! Please enter a number between 1 and 100.");
        promptuser();
    }
});
}