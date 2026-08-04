export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
}

const topics = [
  { title: 'Digital Learning Tools', image: '/images/blog/digital-learning-tools.png', excerpt: 'There are many variations of passages of Lorem Ipsum available, but the majority humour, or randomised words.' },
  { title: 'Online Learning Platforms', image: '/images/blog/online-learning-platforms.png', excerpt: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin.' },
  { title: 'Virtual Reality', image: '/images/blog/virtual-reality.png', excerpt: 'Making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined model.' },
]

export const blogPosts: BlogPost[] = Array.from({ length: 9 }, (_, index) => {
  const topic = topics[index % topics.length]
  return { ...topic, slug: `${topic.title.toLowerCase().replaceAll(' ', '-')}-${index + 1}`, imageAlt: `${topic.title} in modern education` }
})
