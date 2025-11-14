import Hello from "@/components/hello"



const Home = () => {

  console.log("what kind of a component am I?")

  return (
   <main>
    <h1 className='text-3xl underline'>Welcome to the Ultimate Nextjs course!</h1>
    <Hello />
   </main>
  )
}

export default Home