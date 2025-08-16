

function UserCard({name,email,avatar,onDelete,id}) {


 return(

//   <div className=" flex inline-block p-2">

  <div className="bg-[#6F4E37] p-4 rounded-lg shadow transition-transform duration-300 hover:scale-[1.05] hover:shadow-lg text-center text-[#f5e5d7]">
    

<img src={avatar} alt={name} className="w-24 h-24 mx-auto mb-4 rounded-full object-cover border-4 border-[#f5e5d7] transition-transform duration-300 hover:scale-105"/>

    

    <h2 className="text-xl font-semibold mb-1">{name}</h2>


    <p className="text-sm opacity-90">{email}</p>

<button
  className="bg-[#f5e5d7] mt-2 cursor-pointer active:scale-[1.1] active:text-white active:bg-red-500 text-[#6F4E37] font-semibold py-2 px-5 rounded-full shadow-sm transition-all duration-300 transform hover:-translate-y-0.5 hover:opacity-[.8]  "
  onClick={() => onDelete(id)}>
   Delete
</button>


  </div>



)
}

 export default UserCard;

