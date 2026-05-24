// create element through JS
const React={
    createElement:function(tag,styles,child){
        const element=document.createElement(tag);
        if(typeof child==='object'){
          for(let val of child){
            element.append(val);
          }
    } 
        else{
        element.innerText=child;
        }
        for(let key in styles){
            element.style[key]=styles[key];
        }
        return element;
    }
}
const header1=React.createElement("h1",{fontSize:'30px',backgroundColor:"black",color:"white"},"hello coder army");
const header2=React.createElement("h2",{fontSize:'30px',backgroundColor:"white",color:"black"},"How are you");
const ReactDOM={
    render:function(element,root){
        root.append(element);
    }
}
//Unordered list
//HTML
//CSS
//JS
const li1=React.createElement('li',{},"HTML");
const li2=React.createElement('li',{},"CSS");
const li3=React.createElement("li",{},"JavaScript");
const UL=React.createElement('ul',{fontSize:'30px',backgroundColor:"black",color:"white"},[li1,li2,li3]);
ReactDOM.render(header1,document.getElementById('root'));
ReactDOM.render(header2,document.getElementById('root'));
ReactDOM.render(UL,document.getElementById('root'));
// root.append(header1);
// root.append(header2);
