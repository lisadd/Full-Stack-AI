const menu = {
  _meal: '',
  _price: 0,
  get todaysSpecial() {
    if (typeof menu._meal === 'string' && typeof menu._price === 'number') {
      return `Today's Special is ${this._meal} for ${this._price}!`
    } else {
      return 'Meal or price was not set correctly!'
    }
},
  set mealToCheck (meal) {
    if (typeof meal === 'string') {
       this._meal = meal
    }

  },
  set priceToCheck(price) {
    if (typeof price === 'number') {
      this._price =  price
    }
  },
}


menu.mealToCheck = 'chicken piccata'
menu.priceToCheck = 22 

// menu._meal = 'chicken piccata'
// menu._price = 22
// console.log(menu)
console.log(menu.todaysSpecial)
