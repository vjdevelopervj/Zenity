import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faStarHalfStroke, faArrowsSpin } from '@fortawesome/free-solid-svg-icons';
import { statusList } from './Status';
import soleS2 from '../../assets/images/poster/solo-leveling-s2.jpeg';
import kaijuS1 from '../../assets/images/poster/kaiju-no-8-s1.jpeg';
import knyS3SSV from '../../assets/images/poster/kny-s3-ssv.jpeg';
import dandadans2 from '../../assets/images/poster/dandadan-s2.jpeg';
import onepiece from '../../assets/images/poster/onepiece.jpeg';
import btthS5 from '../../assets/images/poster/btth-s5.jpeg';
import renegadeImmortal from '../../assets/images/poster/renegade-immortal.jpeg';
import perfectWorld from '../../assets/images/poster/perfect-world.jpeg';
import jadeDinastyS3 from '../../assets/images/poster/jade-dinasty-s3.jpeg';
import soulLand from '../../assets/images/poster/soul-land.jpeg';

function Donghua() {
    // UPDATE TERBARU
    const updateTerbaru = [
        {
            id: 1,
            title: 'Battle Through The Heavens S5',
            image: btthS5,
            type: 'TV',
            episode: '15',
            statusObj: statusList.ongoing,
        },

        {
            id: 2,
            title: 'Renegades Immortal',
            image: renegadeImmortal,
            type: 'TV',
            episode: '14',
            statusObj: statusList.ongoing,
        },

        {
            id: 3,
            title: 'Perfect World',
            image: perfectWorld,
            type: 'TV',
            episode: '03',
            statusObj: statusList.ongoing,
        },

        {
            id: 4,
            title: 'Jade Dinasty',
            image: jadeDinastyS3,
            type: 'TV',
            episode: '16',
            statusObj: statusList.ongoing,
        },

        {
            id: 5,
            title: 'Soul Land 2: The Peerless Tang Sect',
            image: 'https://animexin.dev/wp-content/uploads/2023/06/soul-land-2-new-HD-768x1077.jpg',
            type: 'TV',
            episode: '01',
            statusObj: statusList.ongoing,
        },

        {
            id: 6,
            title: 'Tales of Herding Gods',
            image: 'https://animexin.dev/wp-content/uploads/2024/10/Tales-of-Herding-Gods-1-768x1076.jpg',
            type: 'TV',
            episode: '04',
            statusObj: statusList.ongoing,
        },

        {
            id: 7,
            title: 'Shrounding the Heavens',
            image: 'https://animexin.dev/wp-content/uploads/2023/05/shrouding-the-heavens-new-768x1077.jpg',
            type: 'TV',
            episode: '02',
            statusObj: statusList.ongoing,
        },

        {
            id: 8,
            title: 'Throne of Seal',
            image: 'https://animexin.dev/wp-content/uploads/2022/04/throne-of-seal-new-2025-768x1077.jpg',
            type: 'TV',
            episode: '15',
            statusObj: statusList.ongoing,
        },

        {
            id: 9,
            title: 'Tales of Demons and Gods Season 9',
            image: 'https://animexin.dev/wp-content/uploads/2025/07/Tales-of-Demons-and-Gods-Season-9.jpg',
            type: 'TV',
            episode: '14',
            statusObj: statusList.ongoing,
        },

        {
            id: 10,
            title: 'Shallowed Star Season 4',
            image: 'https://animexin.dev/wp-content/uploads/2024/08/swallowed-star-s4-768x1365.webp',
            type: 'TV',
            episode: '04',
            statusObj: statusList.ongoing,
        },

        {
            id: 11,
            title: 'Supreme God Emeror',
            image: 'https://animexin.dev/wp-content/uploads/2020/05/Supreme-God-Emperor-Subtitle.webp',
            type: 'TV',
            episode: '02',
            statusObj: statusList.ongoing,
        },

        {
            id: 12,
            title: 'Little Fairy Yao',
            image: 'https://animexin.dev/wp-content/uploads/2025/04/Little-Fairy-Yao-768x1024.jpg',
            type: 'TV',
            episode: '1136',
            statusObj: statusList.ongoing,
        },
    ];

    // DONGHUA POPULER
    const popularDonghua = [
        {
            id: 1,
            title: 'Battle Through The Heavens S5',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: btthS5,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 2,
            title: 'Renegades Immortal',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: renegadeImmortal,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 3,
            title: 'Perfect World',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: perfectWorld,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 4,
            title: 'Jade Dinasty',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: jadeDinastyS3,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 5,
            title: 'Soul Land 2: The Peerless Tang Sect',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2023/06/soul-land-2-new-HD-768x1077.jpg',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 6,
            title: 'Tales of Herding Gods',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2024/10/Tales-of-Herding-Gods-1-768x1076.jpg',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 7,
            title: 'Shrounding the Heavens',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2023/05/shrouding-the-heavens-new-768x1077.jpg',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 8,
            title: 'Throne of Seal',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2022/04/throne-of-seal-new-2025-768x1077.jpg',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 9,
            title: 'Tales of Demons and Gods Season 9',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2025/07/Tales-of-Demons-and-Gods-Season-9.jpg',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },

        {
            id: 10,
            title: 'Shallowed Star Season 4',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://animexin.dev/wp-content/uploads/2024/08/swallowed-star-s4-768x1365.webp',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,
        },
    ];

    // Duplicate the ongoing donghua for seamless scrolling
    const ongoingDonghua = [...updateTerbaru, ...updateTerbaru];


    return (
        <section className="text-white grid grid-cols-4 px-40 py-10 gap-5">
            {/* UPDATE TERBARU */}
            <div className="rounded-xl col-span-3">
                {/* Latest Donghua Updates */}
                <div className='mb-5'>
                    <div id='title' className='flex items-center justify-between px-5 py-2 mb-2 w-auto bg-gradient-to-br from-purple-950 to-fuchsia-950 rounded-t-xl text-2xl font-bold'>
                        <div className='flex items-center justify-center gap-3'>
                            <FontAwesomeIcon icon={faArrowsSpin} className='text-purple-300' />
                            <h1>Update Donghua Terbaru</h1>
                        </div>
                        <div className='text-sm font-normal flex items-center justify-center gap-3 text-gray-300'>
                            <button><i className='bx  bx-caret-left hover:text-fuchsia-300 transition-all ease-in-out duration-300'  ></i> </button>
                            <a href="#" className='hover:text-fuchsia-300 transition-all ease-in-out duration-300'>Lihat Semua</a>
                            <button><i className='bx  bx-caret-right hover:text-fuchsia-300 transition-all ease-in-out duration-300'  ></i> </button>
                        </div>
                    </div>
                    <div className='bg-[#252525] rounded-b-xl grid grid-cols-6 gap-5 p-5'>
                        {updateTerbaru.map((terbaru) => (
                            <a href="" key={terbaru.id} className='relative w-full rounded-lg overflow-hidden group'>
                                <img
                                    src={terbaru.image}
                                    alt={terbaru.title}
                                    className='w-full h-64 object-cover group-hover:scale-110 transition-all ease-in-out duration-300'
                                />
                                <div className='bg-gradient-to-t from-fuchsia-900/90 to-transparent absolute bottom-0 w-full p-3'>
                                    <h3 className='mb-1 text-sm font-semibold line-clamp-2'>{terbaru.title}</h3>
                                    <p className='text-xs flex justify-between'>
                                        <span className='text-emerald-300'>{terbaru.type}</span>
                                        <span className='text-blue-300'>Ep {terbaru.episode}</span>
                                    </p>
                                </div>
                                <div className={`px-5 py-1 absolute top-0 left-0 rounded-br-full shadow-sm ${terbaru.statusObj.bgcolor}`}>
                                    <p className='text-white text-sm'>{terbaru.statusObj.status}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Ongoing Donghua with Marquee Effect */}
                <div>
                    <div id='title' className='flex items-center px-5 py-2 mb-2 w-auto bg-gradient-to-br from-purple-950 to-fuchsia-950 rounded-t-xl gap-3 text-2xl font-bold'>
                        <FontAwesomeIcon icon={faArrowsSpin} className='text-purple-300' />
                        <h1>Donghua On Going</h1>
                    </div>
                    <div className='bg-[#252525] rounded-b-xl p-5 overflow-hidden'>
                        <div className="relative w-full overflow-hidden">
                            <div className="animate-marquee whitespace-nowrap">
                                {ongoingDonghua.map((donghua, index) => (
                                    <div key={`${donghua.id}-${index}`} className="inline-block mx-3 w-40">
                                        <a href="#" className='relative block group overflow-hidden'>
                                            <img
                                                src={donghua.image}
                                                alt={donghua.title}
                                                className='w-full h-52 object-cover rounded-lg group-hover:scale-105 transition-all duration-300'
                                            />
                                            <div className='bg-gradient-to-t from-fuchsia-900/90 to-transparent absolute bottom-0 w-full p-2 rounded-b-lg'>
                                                <h3 className='text-sm font-medium line-clamp-2'>{donghua.title}</h3>
                                                <p className='text-xs flex justify-between mt-1'>
                                                    <span className='text-emerald-300'>{donghua.type}</span>
                                                    <span className='text-blue-300'>Ep {donghua.episode}</span>
                                                </p>
                                            </div>
                                            <div className={`px-5 py-1 absolute top-0 left-0 rounded-br-full shadow-sm ${donghua.statusObj.bgcolor}`}>
                                                <p className='text-white text-sm'>{donghua.statusObj.status}</p>
                                            </div>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rekomendasi Donghua with Marquee Effect */}
                <div>
                    <div id='title' className='flex items-center px-5 py-2 mb-2 w-auto bg-gradient-to-br from-purple-950 to-fuchsia-950 rounded-t-xl gap-3 text-2xl font-bold'>
                        <FontAwesomeIcon icon={faArrowsSpin} className='text-purple-300' />
                        <h1>Rekomendasi Donghua</h1>
                    </div>
                    <div className='bg-[#252525] rounded-b-xl p-5 overflow-hidden'>
                        <div className="relative w-full overflow-hidden">
                            <div className="animate-marquee whitespace-nowrap">
                                {ongoingDonghua.map((donghua, index) => (
                                    <div key={`${donghua.id}-${index}`} className="inline-block mx-3 w-40">
                                        <a href="#" className='relative block group overflow-hidden'>
                                            <img
                                                src={donghua.image}
                                                alt={donghua.title}
                                                className='w-full h-52 object-cover rounded-lg group-hover:scale-105 transition-all duration-300'
                                            />
                                            <div className='bg-gradient-to-t from-fuchsia-900/90 to-transparent absolute bottom-0 w-full p-2 rounded-b-lg'>
                                                <h3 className='text-sm font-medium line-clamp-2'>{donghua.title}</h3>
                                                <p className='text-xs flex justify-between mt-1'>
                                                    <span className='text-emerald-300'>{donghua.type}</span>
                                                    <span className='text-blue-300'>Ep {donghua.episode}</span>
                                                </p>
                                            </div>
                                            <div className={`px-5 py-1 absolute top-0 left-0 rounded-br-full shadow-sm ${donghua.statusObj.bgcolor}`}>
                                                <p className='text-white text-sm'>{donghua.statusObj.status}</p>
                                            </div>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* DONGHUA POPULER */}
            <div>
                <div id="title" className='bg-gradient-to-br from-purple-950 to-fuchsia-950 px-5 py-2 mb-2 rounded-t-xl flex items-center text-2xl font-bold gap-3'>
                    <FontAwesomeIcon icon={faStar} className='text-purple-300' />
                    <h1>Donghua Populer</h1>
                </div>
                <div className='bg-[#252525] rounded-b-xl'>
                    {popularDonghua.map((donghua) => (
                        <a
                            href='#'
                            key={donghua.id}
                            className='flex items-center gap-3 px-5 py-3 hover:bg-fuchsia-900/50 transition-all ease-in-out duration-300 border-b border-gray-800 last:border-b-0'
                        >
                            <img
                                src={donghua.image}
                                alt={donghua.title}
                                className='w-16 h-20 object-cover rounded'
                            />
                            <div className='flex-1 min-w-0'>
                                <h1 className='font-bold text-sm truncate'>{donghua.title}</h1>
                                <p className='text-xs text-gray-400 truncate'>Genre: {donghua.genres}</p>
                                <p className='text-xs text-yellow-300 mt-1'>
                                    <FontAwesomeIcon icon={donghua.star1} />
                                    <FontAwesomeIcon icon={donghua.star2} />
                                    <span className='text-gray-400 ml-1'>{donghua.rating}</span>
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* Add Tailwind CSS for the marquee animation */}
            <style jsx>{`
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                    display: inline-block;
                }
                
                @keyframes marquee {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }
            `}</style>
        </section>
    )
}

export default Donghua;