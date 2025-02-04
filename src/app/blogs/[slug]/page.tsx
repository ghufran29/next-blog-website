import Comments from '@/components/Comments';
import ShareBlog from '@/components/ShareBlog';
import { client } from '@/sanity/lib/client';
import { PortableText } from 'next-sanity'
import Image from 'next/image';

interface Blog {
  title: string;
  image: string;
  content: Array<{ _type: string; children?: { text: string }[] }>;
  slug: string;
}

// interface Params {
//     params: {
//       slug: string;
//     };
// }

const components = {
  types: {
    image: ({ value }: { value: { asset: { url: string } } }) => (
      <Image src={value.asset.url} alt="Embedded Image" width={800} height={600} className="my-5 rounded-md shadow-lg" />
    ),
  },
  block: {
    h1: ({ children }: { children?: React.ReactNode }) => (
      <h1 className="text-4xl font-bold mb-6">{children}</h1>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="text-2xl lg:text-3xl font-semibold mb-4">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="text-xl lg:text-2xl font-semibold my-5">{children}</h3>
    ),
    h4: ({ children }: { children?: React.ReactNode }) => (
      <h4 className="text-lg lg:text-xl font-medium my-5">{children}</h4>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-base leading-relaxed text-gray-900 mb-8">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-disc pl-6 my-3">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="list-decimal pl-6 my-3">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <li className="ml-4">{children}</li>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <li className="ml-4">{children}</li>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-bold">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
    underline: ({ children }: { children?: React.ReactNode }) => (
      <span className="underline">{children}</span>
    ),
  },
};

const page = async ({ params }: any) => {
    const { slug } = params;
    
    const blog: Blog = await client.fetch(`
        *[_type == "blog" && slug.current == $slug][0] {
          title,
          "image": image.asset->url,
          content,
          "slug": slug.current,
        }
      `,{slug});

  return (
      <>
    <div className='bg-gray-200 px-5 py-5 md:px-12 lg:px-28'>
        <div className='text-center my-24'>
            <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>{blog.title}</h1>
            <Image className='mx-auto mt-5 border w-12 h-12 lg:w-16 lg:h-16 border-white rounded-full' src="/assets/profile_icon.png" width={50} height={50} alt='author-pic'/>
            <p className='mt-1 pb-2 text-base lg:text-lg max-w-[740px] mx-auto'>M. Ghufran</p>
        </div>
    </div>
    <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
      <Image className='border-4 border-white' src={blog.image} width={1280} height={720} alt={blog.title}/>
      <div className='mt-10'>
      <PortableText value={blog.content} components={components} />
      </div>

      <ShareBlog blogTitle={blog.title} />

      <Comments/>
    </div>
      </>
  )
}

export default page