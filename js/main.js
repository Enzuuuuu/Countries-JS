import { countries } from "../data/countries.js"

const url = 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/'

function createCountryDiv(){
    const div = document.getElementById('all-countries')
    for(const country in countries){
        const countryDiv = document.createElement('div')
        countryDiv.classList.add('country')

        const flag = document.createElement('img')
        const sigla = country.toLowerCase()

        flag.src = `${url}${sigla}.svg`
        flag.alt = countries[country]

        const countryName = document.createElement('p')
        countryName.textContent = countries[country]
        countryName.classList.add('country-name')

        countryDiv.appendChild(flag)
        countryDiv.appendChild(countryName)
        
        div.appendChild(countryDiv)
    }
}

createCountryDiv()