// Photos taken from the company profile PDF
import logo from './assets/logo.png'
import heroImg from './assets/hero.jpg'
import roadImg from './assets/road.jpg'

const work = import.meta.glob('./assets/work/*.jpg', { eager: true, import: 'default' })
const equipment = import.meta.glob('./assets/equipment/*.jpg', { eager: true, import: 'default' })

export const workImg = (name) => work[`./assets/work/${name}.jpg`]
export const equipmentImg = (name) => equipment[`./assets/equipment/${name}.jpg`]
export { logo, heroImg, roadImg }
