import { Router } from "express";

const router = Router()

const productos=[
    {id:1, nombre: "PC Gamer", precio: 690},
    {id:2, nombre: "Teclado Gamer", precio: 90},
    {id:3, nombre: "Mouse RGB", precio: 60},
]

router.get('/hola', (req, res)=>{
    const datosUsuario ={
        nombre: "lucas",
        producto: "pc gamer",
        esAdmin: true
    }
    res.render("productos", datosUsuario)
})

router.get('/pcTorres', (req, res)=>{
    res.render('pcTorres', {
        titulo: "listado de torres armadas",
        pcTorres:productos,
        hayProductos: productos.length>0
    })
})

export default router;