// socialMedia

const socialMedia = {
    usuarios: [
        {
            username: 'omario solto'
        }
    ],
    posts: [
        {
            id: 1,
            owner: 'guigui',
            content: 'hoiii'
        }
    ]
}

// CREATE
function criaPost({ owner, content }) {
    const newPost = {
        id: Date.now(), // gera id único
        owner,
        content
    }

    socialMedia.posts.push(newPost)
    return newPost
}

criaPost({ owner: 'guigui2', content: 'segundo twitte' })
console.log(socialMedia.posts)


// READ
function pegaPosts() {
    return socialMedia.posts
}

console.log(pegaPosts())


// UPDATE
function atualizaContentDoPost(id, novoConteudo) {
    const post = pegaPosts().find((p) => p.id === id)

    if (!post) {
        console.log('Post não encontrado')
        return
    }

    post.content = novoConteudo
}

atualizaContentDoPost(1, 'novo conteudo do post')
console.log(pegaPosts())


// DELETE
function apagaPost(id) {
    socialMedia.posts = pegaPosts().filter((p) => p.id !== id)
}

apagaPost(2)
console.log(pegaPosts())