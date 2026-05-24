const element=React.createElement('h1',{id:"first",className:"Rahul",style:{backgroundColor:"red",fontSize:'30px',color:"white"}},"hello coder army");
// ReactDOM.render(element,document.getElementById('root'));
const element2=React.createElement('h1',{id:"first",className:"Rahul",style:{backgroundColor:"black",fontSize:'30px',color:"red"}},"hello coder army");
const div1=React.createElement('div',{},[element,element2]);
const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(div1);
// root.render(element2);
