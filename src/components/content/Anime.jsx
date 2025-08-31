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

function Anime() {
    // UPDATE TERBARU
    const updateTerbaru = [
        {
            id: 1,
            title: 'Keijin Gentoushou',
            image: 'https://i.pinimg.com/736x/63/00/4f/63004f5ab3e2765a93ede9007e6fca12.jpg',
            type: 'TV',
            episode: '15',
            statusObj: statusList.completed,
        },
        {
            id: 2,
            title: 'Sakamoto Days',
            image: 'https://i.pinimg.com/736x/b4/14/36/b41436c976680dd3ca436b768411b8fd.jpg',
            type: 'TV',
            episode: '14',
            statusObj: statusList.pending,
        },
        {
            id: 3,
            title: 'Grand Blue S2',
            image: 'https://i.pinimg.com/736x/2b/21/b4/2b21b48c344093ec1d3bb37c6d96f57a.jpg',
            type: 'TV',
            episode: '03',
            statusObj: statusList.ongoing,
        },
        {
            id: 4,
            title: 'To Be Hero X',
            image: 'https://i.pinimg.com/1200x/81/e5/df/81e5df8155c4572d1dae9317f8d50933.jpg',
            type: 'TV',
            episode: '16',
            statusObj: statusList.ongoing,
        },
        {
            id: 5,
            title: 'Kaiju No. 8 S2',
            image: 'https://i.pinimg.com/736x/91/d9/ac/91d9ac4e03a0df2dbe50e234665944e8.jpg',
            type: 'TV',
            episode: '01',
            statusObj: statusList.ongoing,
        },
        {
            id: 6,
            title: 'Takopii no Genzai',
            image: 'https://i.pinimg.com/736x/22/c6/77/22c6774fc371f2a5a3beccdec52de159.jpg',
            type: 'TV',
            episode: '04',
            statusObj: statusList.ongoing,
        },
        {
            id: 7,
            title: 'Tougen Anki',
            image: 'https://i.pinimg.com/736x/1f/77/33/1f7733016f5f570255bc8d771567cd47.jpg',
            type: 'TV',
            episode: '02',
            statusObj: statusList.ongoing,
        },
        {
            id: 8,
            title: 'Dandadan S2',
            image: 'https://i.pinimg.com/1200x/de/90/cb/de90cb3c5685a29074a0e71102e1c244.jpg',
            type: 'TV',
            episode: '15',
            statusObj: statusList.ongoing,
        },
        {
            id: 9,
            title: 'Dr.Stone Season 4: Science Future',
            image: 'https://i.pinimg.com/736x/e4/f0/8a/e4f08a01ed9783aa51480eca48900df1.jpg',
            type: 'TV',
            episode: '14',
            statusObj: statusList.ongoing,
        },
        {
            id: 10,
            title: 'Jigoku Sensei Nube Remake (2025)',
            image: 'https://i0.wp.com/anime.oploverz.ac/wp-content/uploads/2025/06/Jigoku-Sensei-Nube-Remake.jpg?resize=247,350',
            type: 'TV',
            episode: '04',
            statusObj: statusList.ongoing,
        },
        {
            id: 11,
            title: 'Tate no Yuusha no Nariagari S4',
            image: 'https://i.pinimg.com/736x/d5/50/c6/d550c66f0f078f944ee23b26f28a0b1a.jpg',
            type: 'TV',
            episode: '02',
            statusObj: statusList.ongoing,
        },
        {
            id: 12,
            title: 'One Piece',
            image: onepiece,
            type: 'TV',
            episode: '1136',
            statusObj: statusList.ongoing,
        },
    ];

    // ANIME POPULER
    const popularAnime = [
        {
            id: 1,
            title: 'One Piece',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: onepiece,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 2,
            title: 'Solo Leveling S2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: soleS2,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 3,
            title: 'Kaiju No. 8',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: kaijuS1,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 4,
            title: 'Kimetsu No Yaiba: Swordsmith Village Arc',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: knyS3SSV,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 5,
            title: 'Dandadan S2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: dandadans2,
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 6,
            title: 'Jujutsu Kaisen Season 2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i2.wp.com/anime.oploverz.ac/wp-content/uploads/2023/07/370029143_843943907099867_3619308386802142389_n.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 7,
            title: 'Chainsaw Man',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i1.wp.com/anime.oploverz.ac/wp-content/uploads/2022/09/Chainsaw-Man.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 8,
            title: 'Shingeki no Kyojin: The Final Season',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i2.wp.com/anime.oploverz.ac/wp-content/uploads/2023/03/Shingeki-no-Kyojin-Season-4-Final-Bagian-1-Subtitle-Indonesia.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 9,
            title: 'Mushoku Tensei Season 2',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i0.wp.com/anime.oploverz.ac/wp-content/uploads/2023/07/Mushoku-Tensei-S2.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
        {
            id: 10,
            title: 'Blue Lock S2: Blue Lock Vs, U-20 Japan',
            star1: faStar,
            star2: faStarHalfStroke,
            rating: 4.5,
            image: 'https://i0.wp.com/anime.oploverz.ac/wp-content/uploads/2024/09/Blue-Lock-S2-Blue-Lock-Vs.-U-20-Japan.jpg?resize=247,350',
            genres: 'Action, Adventure, Fantasy',
            statusObj: statusList.ongoing,

        },
    ];
    // REKOMENDASI ANIME
    const rekomendasiAnime = [
        {
            id: 1,
            title: 'Keijin Gentoushou',
            image: 'https://i.pinimg.com/736x/63/00/4f/63004f5ab3e2765a93ede9007e6fca12.jpg',
            type: 'TV',
            episode: '15',
            statusObj: statusList.completed,
        },
        {
            id: 2,
            title: 'Sakamoto Days',
            image: 'https://i.pinimg.com/736x/b4/14/36/b41436c976680dd3ca436b768411b8fd.jpg',
            type: 'TV',
            episode: '14',
            statusObj: statusList.pending,
        },
        {
            id: 3,
            title: 'Grand Blue S2',
            image: 'https://i.pinimg.com/736x/2b/21/b4/2b21b48c344093ec1d3bb37c6d96f57a.jpg',
            type: 'TV',
            episode: '03',
            statusObj: statusList.ongoing,
        },
        {
            id: 4,
            title: 'To Be Hero X',
            image: 'https://i.pinimg.com/1200x/81/e5/df/81e5df8155c4572d1dae9317f8d50933.jpg',
            type: 'TV',
            episode: '16',
            statusObj: statusList.ongoing,
        },
        {
            id: 5,
            title: 'Kaiju No. 8 S2',
            image: 'https://i.pinimg.com/736x/91/d9/ac/91d9ac4e03a0df2dbe50e234665944e8.jpg',
            type: 'TV',
            episode: '01',
            statusObj: statusList.ongoing,
        },
        {
            id: 6,
            title: 'Takopii no Genzai',
            image: 'https://i.pinimg.com/736x/22/c6/77/22c6774fc371f2a5a3beccdec52de159.jpg',
            type: 'TV',
            episode: '04',
            statusObj: statusList.ongoing,
        },
        {
            id: 7,
            title: 'Tougen Anki',
            image: 'https://i.pinimg.com/736x/1f/77/33/1f7733016f5f570255bc8d771567cd47.jpg',
            type: 'TV',
            episode: '02',
            statusObj: statusList.ongoing,
        },
        {
            id: 8,
            title: 'Dandadan S2',
            image: 'https://i.pinimg.com/1200x/de/90/cb/de90cb3c5685a29074a0e71102e1c244.jpg',
            type: 'TV',
            episode: '15',
            statusObj: statusList.ongoing,
        },
        {
            id: 9,
            title: 'Dr.Stone Season 4: Science Future',
            image: 'https://i.pinimg.com/736x/e4/f0/8a/e4f08a01ed9783aa51480eca48900df1.jpg',
            type: 'TV',
            episode: '14',
            statusObj: statusList.ongoing,
        },
        {
            id: 10,
            title: 'Jigoku Sensei Nube Remake (2025)',
            image: 'https://i0.wp.com/anime.oploverz.ac/wp-content/uploads/2025/06/Jigoku-Sensei-Nube-Remake.jpg?resize=247,350',
            type: 'TV',
            episode: '04',
            statusObj: statusList.ongoing,
        },
        {
            id: 11,
            title: 'Tate no Yuusha no Nariagari S4',
            image: 'https://i.pinimg.com/736x/d5/50/c6/d550c66f0f078f944ee23b26f28a0b1a.jpg',
            type: 'TV',
            episode: '02',
            statusObj: statusList.ongoing,
        },
        {
            id: 12,
            title: 'One Piece',
            image: onepiece,
            type: 'TV',
            episode: '1136',
            statusObj: statusList.ongoing,
        },
    ];

    // Duplicate the ongoing anime for seamless scrolling
    const ongoingAnime = [...updateTerbaru, ...updateTerbaru];
    // const animeRekomendasiAnime = [...rekomendasiAnime, ...rekomendasiAnime];

    return (
        <section className="text-white grid grid-cols-4 px-40 py-10 gap-5">
            {/* UPDATE TERBARU */}
            <div className="rounded-xl col-span-3">
                {/* Latest Anime Updates */}
                <div className='mb-5'>
                    <div id='title' className='flex items-center justify-between px-5 py-2 mb-2 w-auto bg-gradient-to-br from-purple-950 to-fuchsia-950 rounded-t-xl text-2xl font-bold'>
                        <div className='flex items-center justify-center gap-3'>
                            <FontAwesomeIcon icon={faArrowsSpin} className='text-purple-300' />
                            <h1>Update Anime Terbaru</h1>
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

                {/* Ongoing Anime with Marquee Effect */}
                <div>
                    <div id='title' className='flex items-center px-5 py-2 mb-2 w-auto bg-gradient-to-br from-purple-950 to-fuchsia-950 rounded-t-xl gap-3 text-2xl font-bold'>
                        <FontAwesomeIcon icon={faArrowsSpin} className='text-purple-300' />
                        <h1>Anime On Going</h1>
                    </div>
                    <div className='bg-[#252525] rounded-b-xl p-5 overflow-hidden'>
                        <div className="relative w-full overflow-hidden">
                            <div className="animate-marquee whitespace-nowrap">
                                {ongoingAnime.map((anime, index) => (
                                    <div key={`${anime.id}-${index}`} className="inline-block mx-3 w-40">
                                        <a href="#" className='relative block group overflow-hidden'>
                                            <img
                                                src={anime.image}
                                                alt={anime.title}
                                                className='w-full h-52 object-cover rounded-lg group-hover:scale-105 transition-all duration-300'
                                            />
                                            <div className='bg-gradient-to-t from-fuchsia-900/90 to-transparent absolute bottom-0 w-full p-2 rounded-b-lg'>
                                                <h3 className='text-sm font-medium line-clamp-2'>{anime.title}</h3>
                                                <p className='text-xs flex justify-between mt-1'>
                                                    <span className='text-emerald-300'>{anime.type}</span>
                                                    <span className='text-blue-300'>Ep {anime.episode}</span>
                                                </p>
                                            </div>
                                            <div className={`px-5 py-1 absolute top-0 left-0 rounded-br-full shadow-sm ${anime.statusObj.bgcolor}`}>
                                                <p className='text-white text-sm'>{anime.statusObj.status}</p>
                                            </div>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rekomendasi Anime with Marquee Effect */}
                <div>
                    <div id='title' className='flex items-center px-5 py-2 mb-2 w-auto bg-gradient-to-br from-purple-950 to-fuchsia-950 rounded-t-xl gap-3 text-2xl font-bold'>
                        <FontAwesomeIcon icon={faArrowsSpin} className='text-purple-300' />
                        <h1>Rekomendasi Anime</h1>
                    </div>
                    <div className='bg-[#252525] rounded-b-xl p-5 overflow-hidden'>
                        <div className="relative w-full overflow-hidden">
                            <div className="animate-marquee whitespace-nowrap">
                                {ongoingAnime.map((anime, index) => (
                                    <div key={`${anime.id}-${index}`} className="inline-block mx-3 w-40">
                                        <a href="#" className='relative block group overflow-hidden'>
                                            <img
                                                src={anime.image}
                                                alt={anime.title}
                                                className='w-full h-52 object-cover rounded-lg group-hover:scale-105 transition-all duration-300'
                                            />
                                            <div className='bg-gradient-to-t from-fuchsia-900/90 to-transparent absolute bottom-0 w-full p-2 rounded-b-lg'>
                                                <h3 className='text-sm font-medium line-clamp-2'>{anime.title}</h3>
                                                <p className='text-xs flex justify-between mt-1'>
                                                    <span className='text-emerald-300'>{anime.type}</span>
                                                    <span className='text-blue-300'>Ep {anime.episode}</span>
                                                </p>
                                            </div>
                                            <div className={`px-5 py-1 absolute top-0 left-0 rounded-br-full shadow-sm ${anime.statusObj.bgcolor}`}>
                                                <p className='text-white text-sm'>{anime.statusObj.status}</p>
                                            </div>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* POPULAR ANIME */}
            <div>
                <div id="title" className='bg-gradient-to-br from-purple-950 to-fuchsia-950 px-5 py-2 mb-2 rounded-t-xl flex items-center text-2xl font-bold gap-3'>
                    <FontAwesomeIcon icon={faStar} className='text-purple-300' />
                    <h1>Anime Populer</h1>
                </div>
                <div className='bg-[#252525] rounded-b-xl'>
                    {popularAnime.map((anime) => (
                        <a
                            href='#'
                            key={anime.id}
                            className='flex items-center gap-3 px-5 py-3 hover:bg-fuchsia-900/50 transition-all ease-in-out duration-300 border-b border-gray-800 last:border-b-0'
                        >
                            <img
                                src={anime.image}
                                alt={anime.title}
                                className='w-16 h-20 object-cover rounded'
                            />
                            <div className='flex-1 min-w-0'>
                                <h1 className='font-bold text-sm truncate'>{anime.title}</h1>
                                <p className='text-xs text-gray-400 truncate'>Genre: {anime.genres}</p>
                                <p className='text-xs text-yellow-300 mt-1'>
                                    <FontAwesomeIcon icon={anime.star1} />
                                    <FontAwesomeIcon icon={anime.star2} />
                                    <span className='text-gray-400 ml-1'>{anime.rating}</span>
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

export default Anime;