const heading1 = React.createElement('h1', 
    {id:"headingtop"}, 'Hello, World!');
const root= ReactDOM.createRoot(document.getElementById('root'));
root.render(heading1);

const parent= React.createElement('div', {id:"parent"},
    React.createElement('div', {id:"child"}, 
        [
            React.createElement('h1', {id:"heading1"}, 'I am h1 tag'),
        React.createElement('h2', {id:"heading2"}, 'I am h2 tag'),
        React.createElement('h3', {id:"heading3"}, 'I am h3 tag')   
    ])
);

root.render(parent); 
console.log(parent); // React element object 