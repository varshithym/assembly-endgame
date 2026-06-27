import React from "react";
import './App.css'
import { Languages } from "./components/Languages";
import {clsx} from "clsx"
import { getFarewellText,getRandomWord } from "./utils";
import Confetti from "react-confetti"

export default function App(){
  const [currentWorld, setCurrentWorld] = React.useState(getRandomWord())
  const [guessedLetter, setGuessedLetter] = React.useState([]);

  const wrongGuessesCount = guessedLetter.filter(letter => !currentWorld.includes(letter)).length
  const GameWon = currentWorld.split("").every(letter => guessedLetter.includes(letter))
  const isGameLost = wrongGuessesCount >= Languages.length-1
  const GameOver = GameWon || isGameLost 
  const lastGuessedLetter = guessedLetter[guessedLetter.length-1]
  const isLastGuessIncorext = lastGuessedLetter &&    !currentWorld.includes(lastGuessedLetter)
  
  const alphabet = "abcdefghijklmnopqrstuvwxyz"
  function addGuessedLetter(letter){
   
    setGuessedLetter(prev=> prev.includes(letter) ? prev :[...prev,letter])
    

  }
  function startNewGame(){
    setCurrentWorld(getRandomWord())
    setGuessedLetter([])
  }
  const languageElements = Languages.map((language,index )=> {
    const isLangLost = index < wrongGuessesCount
    const styles = {
      backgroundColor:language.backgroundColor,
      color:language.color
    }
    // const className = clsx("chip" ,isLangLost&&"lost")
    return(
      <span
        // className={className}
        className={`chip ${isLangLost ? "lost" : ""}`}
        style={styles}
        key={language.name}
      >
        {language.name}
        
      </span>
    )
  })
  const letterElements = currentWorld.split("").map((letter, index) => {
    const RevealLetter = isGameLost || guessedLetter.includes(letter)
    const letterClassName = clsx(
      isGameLost && !guessedLetter.includes(letter) && "missed-letter"
    )
    return(
      <span key={index} className={letterClassName}>
      {RevealLetter ? letter.toUpperCase():""}
    </span>
    )
  })
 
  const keyBoardElememnts = alphabet.split("").map((letter, index) => {
    const isGuessed = guessedLetter.includes(letter)
    const iscorrect = isGuessed && currentWorld.includes(letter)
    const isWrong = isGuessed && !currentWorld.includes(letter)
    const className = clsx({
      correct: iscorrect,
      wrong: isWrong
    })
   
    return (
      <button
        className={className}
        key={index}
        disabled={GameOver}
        aria-disabled={GameOver}
        onClick={() => addGuessedLetter(letter)}
      >
        {letter.toUpperCase()}
      </button>
    )
  })
  const gameStatusClass = clsx("game-status",{


    lost:isGameLost,
    farewell_message:!GameOver && isLastGuessIncorext
  })
  
    
  return(
    <main>
      {
        GameWon && 
        <Confetti
          recycle={false}
          numberOfPieces={1000} 
        />
      }
      <header>
        <h1>Assembly EndGame</h1>
        <p>Guess the word within 8 attempts to keep the programing world from Assembly</p>

      </header>
      <section className={gameStatusClass}>
        {GameOver ? (
          GameWon ? (
            <>
              <h2>You Win</h2>
              <p>Well done</p>
            </>
          ) : (
            <>
              <h2>You Lose</h2>
              <p>Learn how to assemble the word and save the languages.</p>
            </>
          )




        ) : (isLastGuessIncorext ? (<p className={gameStatusClass}>
          {getFarewellText(Languages[wrongGuessesCount-1].name)}
        </p>) : null)
          
        
        }


      </section>
      <section className="language-chips">
        {languageElements}
      </section>
      <section className="word">
        {letterElements}
      </section>
      <section className="keyboard">
        {keyBoardElememnts}
      </section>
      {GameOver && <button className="newgame" onClick={startNewGame}>New Game</button>}
    </main>
  )
}