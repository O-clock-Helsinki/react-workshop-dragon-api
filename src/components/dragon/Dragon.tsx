import type { IDragon } from "../../@types"

interface DragonProps {
  dragon: IDragon
}

function Dragon({ dragon }: DragonProps) {
  return (
    <li key={dragon.id}>
      <h2>{dragon.name}</h2>
      <img src={dragon.picture} alt={dragon.name} />
    </li>
  )
}

export default Dragon
