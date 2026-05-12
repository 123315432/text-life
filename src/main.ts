import './style.css'
import { h5LoadingFinished, initH5Platform } from './platform/h5-platform'
import { mountGame } from './ui/app'

const root = document.querySelector<HTMLElement>('#app')

if (!root) {
  throw new Error('missing #app')
}

mountGame(root)
void initH5Platform().finally(() => h5LoadingFinished())
