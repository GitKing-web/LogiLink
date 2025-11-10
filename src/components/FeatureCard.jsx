const FeatureCard = ({ icon, title, description }) => {
    return (
      <div className="bg-white rounded-xl z-50 shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition">
        <div className="text-[#FFD600] text-3xl mb-3">{icon}</div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
    )
  }
  
  export default FeatureCard
  