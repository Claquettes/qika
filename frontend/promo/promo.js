// The deck: a tap or a swipe sends the top card to the back.
;(function () {
  var deck = document.querySelector('.deck')
  var cards = Array.from(deck.children)
  var startX = null
  var startTime = 0
  var dragged = false

  function stack() {
    cards.forEach(function (card, depth) {
      card.dataset.depth = Math.min(depth, 3)
    })
    deck.setAttribute(
      'aria-label',
      Array.from(cards[0].children, function (line) { return line.textContent }).join(', ') + '. Carte suivante',
    )
  }

  function next(direction) {
    var card = cards.shift()
    cards.push(card)
    deck.classList.remove('intro')
    card.style.transform = ''
    card.style.setProperty('--direction', direction)
    card.classList.add('leaving')
    stack()
    setTimeout(function () { card.classList.remove('leaving') }, 320)
  }

  function release(event) {
    if (startX === null) return
    var distance = event.clientX - startX
    startX = null
    deck.classList.remove('dragging')
    var quick = Math.abs(distance) / (event.timeStamp - startTime) > 0.4
    if (dragged && event.type === 'pointerup' && (Math.abs(distance) > 70 || quick)) {
      next(distance < 0 ? -1 : 1)
    } else {
      cards[0].style.transform = ''
    }
    // No click follows a cancelled gesture.
    if (event.type === 'pointercancel') dragged = false
  }

  deck.addEventListener('pointerdown', function (event) {
    if (!event.isPrimary || event.button !== 0) return
    startX = event.clientX
    startTime = event.timeStamp
    dragged = false
  })
  deck.addEventListener('pointermove', function (event) {
    if (startX === null) return
    var distance = event.clientX - startX
    if (!dragged && Math.abs(distance) < 6) return
    if (!dragged) {
      dragged = true
      deck.setPointerCapture(event.pointerId)
      deck.classList.remove('intro')
      deck.classList.add('dragging')
    }
    cards[0].style.transform = 'translateX(' + distance + 'px) rotate(' + distance / 18 + 'deg)'
  })
  deck.addEventListener('pointerup', release)
  deck.addEventListener('pointercancel', release)
  // Also the keyboard. The click that ends a swipe does not count.
  deck.addEventListener('click', function () {
    if (!dragged) next(-1)
    dragged = false
  })

  stack()
})()
