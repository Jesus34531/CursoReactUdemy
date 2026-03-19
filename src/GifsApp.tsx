
import { useState } from 'react'
import { GifList } from './gifs/components/GifList'
import { PreviousSearches } from './gifs/components/PreviousSearches'
import { mockGifs } from './mock-data/gifs.mock'
import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'
import { getGifByQuery } from './gifs/actions/get-gifs-by-query.action'
import type { Gif } from './gifs/interfaces/gif.interface'

export const GifsApp = () => {
    const [gifs, setGifs] = useState<Gif[]>([])

  
    const [previousTerms, setPreviousTerms] = useState<string[]>([])

    const handleTermClicked = (term:string)=>{
      console.log({term});
    }

    const handleSearch = async (query:string='')=>{
      query=query.trim().toLocaleLowerCase();
      // 1. Validar que el query **no esté vacío**
      if (query.length===0)return;
      // 2. Convertir el **query a minúsculas y eliminar espacios** en blanco
      
      // 3. **Evitar búsquedas duplicadas** verificando si el término ya existe en previousTerms ( si existe, no hacer nada )
      if (previousTerms.includes(query))return;
      // 4. Actualizar previousTerms **agregando el nuevo término al inicio y limitando a 8 elementos** máximo, es decir no puede ser un arreglo de más de 8.
     
      
      setPreviousTerms([query,...previousTerms].splice(0,7));

      const gifs = await getGifByQuery(query)
      setGifs(gifs)
    }

  return (
    <>
        <CustomHeader title='Buscador de Gifs' description='Descubre y coomparte el gif perfecto'/>
        
        {/*Serch */}
       
       <SearchBar  
        placeholder="Busca lo que quieras"
        onQuery = {handleSearch}
       />
        


        {/*Busquedas previas */}
        <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>
        {/*Gifs */}
        <GifList gifs={gifs}/>

     </>
    
  )
}
