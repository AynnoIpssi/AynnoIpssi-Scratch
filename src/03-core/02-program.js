// Drag and drop :

const block = document.querySelectorAll(".block");
const boardDrag = document.querySelector(".board");

const blockControlDropZone = document.querySelector(".block-control-drop-zone");
const blockControlHeadDropZone = document.querySelector(".block-control-head-dropzone");
const blockOperatorDropZone = document.querySelector(".block-operator-drop-zone")

const blockControlTotal = document.querySelector(".block-control-wrapper")
const blockControlContent = document.querySelector(".block-control-content")


let blockDragged = null;

block.forEach(block => {
    block.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData('text', e.target.id); 
        e.target.classList.add("dragging"); 
        console.log(block);
    });
});

boardDrag.addEventListener("dragover", (e) => {
    e.preventDefault(); 
});

boardDrag.addEventListener("drop", (e) => {
    e.preventDefault();
    blockDragged = document.querySelector(".dragging"); 
    boardDrag.appendChild(blockDragged)
});


blockControlDropZone.addEventListener("dragover", (e)=>{
    e.preventDefault();
})

blockControlDropZone.addEventListener("drop", (e)=>{
    e.preventDefault();
    blockDragged = document.querySelector(".dragging")
    blockControlDropZone.appendChild(blockDragged)



    const blockDropZoneChildren = blockControlDropZone.children.length;

    //modifie ma drop zone
    const heightChildrenDropZone = 80 * blockDropZoneChildren;
    blockControlDropZone.style.height = (heightChildrenDropZone + 80 )+ "px"
    
    //modifie mon parent blockControlContent en fonction de ma dropzone
    const heightBlockControlDropZone = blockControlDropZone.offsetHeight
    blockControlContent.style.height = (heightBlockControlDropZone + 60) + "px";

    const heightBlockControl = blockControlContent.offsetHeight;
    blockControlTotal.style.height = (heightBlockControl + 60) + "px"; 
})

blockControlHeadDropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
})

blockControlHeadDropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    blockDragged = document.querySelector(".dragging");
    blockControlHeadDropZone.appendChild(blockDragged);

})

blockOperatorDropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
})

blockOperatorDropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    blockDragged = document.querySelector(".dragging");
    blockOperatorDropZone.appendChild(blockDragged);
})




export default {
    block,
    boardDrag,
    blockDragged,
}
