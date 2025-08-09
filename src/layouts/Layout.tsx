import { useEffect } from "react"
import { Outlet } from "react-router-dom"
import Header from "../components/Header"
import Modal from "../components/Modal"
import { useAppStore } from "../stores/useAppStore"
import Notification from "../components/Notification"

export default function Layout() {
  const {loadFromStorage} = useAppStore()
  useEffect(() => {
    loadFromStorage()
  }, [])

  return (
    <>
      <Header />

      {/* Contenido de las demas paginas, las que estan dentro de Layout en el Router */}
      <main className="container mx-auto mt-16">
          <Outlet /> 
      </main>

      <Modal />
      <Notification />
    </>
  )
}
