
function customRender (customElment, container){
    /* Version One
    const element = document.createElement(customElment.type)
    element.innerHTML = customElment.children
    element.setAttribute('href', customElment.props.href)
    element.setAttribute('target', customElment.props.target)

    container.appendChild(element)
    */

    // Version Two

    const element = document.createElement(customElment.type)
    element.innerHTML = customElment.children
    for(const prop in customElment.props){
        if(prop === 'children') continue
        element.setAttribute(prop, customElment.props[prop])
    }
    container.appendChild(element)
}


const customElment = {
    type: 'a',
    props: {
        href: "https://www.google.com/",
        target: "_blank"
    },
    children: 'Click Visit Google'
}

const mainContain = document.querySelector('#root')

customRender(customElment, mainContain)



