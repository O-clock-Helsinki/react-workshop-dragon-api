//Fetch une api distante (dragons : http://localhost:3000/api/dragons)
// Les afficher dans une liste
//Créer un composant Dragon pour le SoC

import { useEffect, useState } from "react"
import Dragon from "./components/dragon/Dragon"
import type { IDragon } from "./@types"

// Bonus Header avec un state partagé
function App() {
  //Création d'un state pour stocker les dragons
  const [dragonList, setDragonList] = useState<IDragon[]>([])
  const [errMsg, setErrMsg] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  //useEffect afin de récupérer les données une fois la page charge
  useEffect(() => {
    //Je prépare une fonction async pour retrieve mes dragons
    async function callDragon() {
      //Je lance mon loader
      setIsLoading(true)
      const url = "http://localhost:3000/api/dragons"
      const error = "No dragon found, try again later..."
      //J'essaye de fetch mes dragons, si ça marche je les stocke dans mon state, sinon j'affiche une erreur
      try {
        const response = await fetch(url)
        //Si la réponse est ok, je parse les données et je les stocke dans mon state, sinon j'affiche une erreur
        if (response.ok) {
          const dragonList = await response.json()
          console.log(dragonList)
          setDragonList(dragonList)
          //Je vide le message d'erreur au cas où il y en avait un
        } else {
          setErrMsg(error)
        }
      } catch (e) {
        //En cas d'erreur de fetch, j'affiche un message d'erreur
        setErrMsg(error)
        console.error(e)
      } finally {
        //Je stoppe le loader
        setIsLoading(false)
      }
    }
    //J'appelle ma fonction pour récupérer les dragons
    callDragon()
  }, [])

  if (isLoading) {
    return <p>loading ....</p>
  }

  if (errMsg) return <p>{errMsg}</p>

  return (
    <section>
      <header>
        <h1>Dragon app</h1>
      </header>
      <p>
        Je vous propose une liste de tous les dragons disponibles sur notre jeu
        :
      </p>
      {/* // Ici préparer les dragons */}
      {dragonList.length > 0 ? (
        <ul>
          {dragonList.map((dragon: IDragon) => (
            <Dragon dragon={dragon} />
          ))}
        </ul>
      ) : (
        <p>Aucun dragon dans la liste</p>
      )}
    </section>
  )
}

export default App
