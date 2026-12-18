ServerEvents.recipes(event => {
    event.remove({
        input: /^everycomp:q.*/
    })
})