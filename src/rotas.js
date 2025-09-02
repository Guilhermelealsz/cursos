import cursoController from './controller/cursoController.js'
import express from 'express'


export function adicionarRotas(api) {
  api.use(cursoController);
  api.use('/public/storage', express.static('public/storage'))
}