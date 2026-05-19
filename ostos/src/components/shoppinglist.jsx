import { useState } from 'react'

function Shoppinglist({ items = [], lisaaOstos, poistaOstos }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (trimmed) {
      lisaaOstos(trimmed)
      setInput('')
    }
  }

  return (
    <div className="shoppinglist">
      <form onSubmit={handleSubmit} className="shopping-form">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Lisää ostos"
        />
        <button type="submit">Lisää</button>
      </form>
          <ul>
            {items.map((item, index) => (
              <li
                key={index}
                onClick={() => poistaOstos(index)}
                className={Date.now() - item.addedAt < 30000 ? 'new-item' : ''}>{item.text}
              </li>
            ))}
          </ul>
    </div>
  )
}

export default Shoppinglist