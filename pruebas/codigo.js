
const din = nombre => {
    let dinero = parseFloat(prompt("Cuanto dinero tienes "))
    if (dinero >= 2) {
        return(`${nombre} Te alcanza y te sobra para el de chocolate<br>`)
    }
    else if (dinero >= 1.5 ) {
        return(`${nombre} Te alcanza para el de fresa<br>`)
        
    }
    else if (dinero >= 1 ) {
        return(`${nombre} Te alcanza para el de crema<br>`)
        
    }
    else if (dinero >= 0.5 ) {
        return(`${nombre} Te alcanza para el de agua<br>`)
        
    }
}

document.write(din("yeyo"))
document.write(din("pedro"))
document.write(din("cofla"))








