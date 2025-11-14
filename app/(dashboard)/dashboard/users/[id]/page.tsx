
const UserDetails = async ({ params }: { params: Promise<{ id : string }>}) => {
    const { id } = await params
  return (
    <div>
        <h1 className='text-3xl font-bold'>Showing details for User #{id}</h1>
    </div>
  )
}

export default UserDetails