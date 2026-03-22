import about_img from '../assets/about.png'
import play_icon from '../assets/play-icon.png'

const About = () => {
  return (
    <div className="w-full px-6 md:px-16 py-16 bg-white " id='about'>

      <div className="flex flex-col md:flex-row items-center gap-12">

        {/* LEFT: Image */}
        <div className="relative w-full md:w-1/2">
          <img src={about_img} alt="" className="w-full rounded-xl" />

          <img
            src={play_icon}
            alt=""
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 cursor-pointer"
          />
        </div>

        {/* RIGHT: Text */}
        <div className="w-full md:w-1/2">
          <p className="text-sm text-indigo-600 font-semibold uppercase">
            About University
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
            Nurturing Tomorrow's Leaders Today
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Embark on a transformative educational journey with our university’s comprehensive education programs...
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            With a focus on innovation, hands-on learning, and personalized mentorship...
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Whether you aspire to become a teacher, administrator, counselor, or educational leader...
          </p>
        </div>

      </div>
    </div>
  )
}

export default About
