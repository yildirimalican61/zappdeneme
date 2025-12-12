from models import Content, Platform

PLATFORMS = [
    Platform(
        id="netflix",
        name="Netflix",
        logo_url="https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=200",
        color="#E50914",
        website_url="https://netflix.com",
        description="Dünyanın en popüler streaming platformu"
    ),
    Platform(
        id="disney",
        name="Disney+",
        logo_url="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=200",
        color="#113CCF",
        website_url="https://disneyplus.com",
        description="Disney, Pixar, Marvel, Star Wars"
    ),
    Platform(
        id="hbo",
        name="HBO Max",
        logo_url="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=200",
        color="#9333ea",
        website_url="https://hbomax.com",
        description="Premium içerik platformu"
    ),
    Platform(
        id="prime",
        name="Amazon Prime Video",
        logo_url="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200",
        color="#00A8E1",
        website_url="https://primevideo.com",
        description="Amazon'un streaming servisi"
    ),
    Platform(
        id="appletv",
        name="Apple TV+",
        logo_url="https://images.unsplash.com/photo-1621768216002-5ac171876625?w=200",
        color="#000000",
        website_url="https://tv.apple.com",
        description="Apple'ın orijinal içerikleri"
    ),
    Platform(
        id="blutv",
        name="BluTV",
        logo_url="https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=200",
        color="#0066FF",
        website_url="https://blutv.com",
        description="Türkiye'nin dijital platformu"
    ),
    Platform(
        id="mubi",
        name="Mubi",
        logo_url="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=200",
        color="#2A7FFF",
        website_url="https://mubi.com",
        description="Sanat filmleri platformu"
    ),
    Platform(
        id="gain",
        name="Gain",
        logo_url="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200",
        color="#FF6B6B",
        website_url="https://gain.tv",
        description="Türk içerikleri"
    ),
    Platform(
        id="exxen",
        name="Exxen",
        logo_url="https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=200",
        color="#00D4FF",
        website_url="https://exxen.com",
        description="Spor ve eğlence platformu"
    ),
    Platform(
        id="tod",
        name="TOD",
        logo_url="https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=200",
        color="#FFA500",
        website_url="https://tod.tv",
        description="Türksat'ın dijital platformu"
    ),
]

MOCK_CONTENTS = [
    # Netflix Movies
    Content(
        id="1",
        title="The Quantum Paradox",
        description="Bir fizikçi, paralel evrenleri keşfeder ve gerçekliğin doğasını sorgulamaya başlar.",
        type="movie",
        genre=["Bilim Kurgu", "Gerilim"],
        year=2024,
        rating=8.7,
        duration="2sa 15dk",
        platform="netflix",
        poster_url="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        cast=["Emma Stone", "Oscar Isaac", "Tilda Swinton"],
        director="Denis Villeneuve",
        trending_score=95,
        is_new=True
    ),
    Content(
        id="2",
        title="Laughter Therapy",
        description="Bir komedyen, hastane yönetimi için terapi seansları vermeye başlar.",
        type="movie",
        genre=["Komedi", "Dram"],
        year=2024,
        rating=7.9,
        duration="1sa 45dk",
        platform="netflix",
        poster_url="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        cast=["Bill Hader", "Amy Poehler"],
        director="Judd Apatow",
        trending_score=88,
        is_new=True
    ),
    # Disney+ Movies
    Content(
        id="3",
        title="Kingdom of Stars",
        description="Genç bir prenses, krallığını karanlık güçlerden kurtarmak için büyülü bir yolculuğa çıkar.",
        type="movie",
        genre=["Fantastik", "Macera"],
        year=2024,
        rating=8.4,
        duration="2sa 10dk",
        platform="disney",
        poster_url="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        cast=["Zendaya", "Tom Holland"],
        director="Jon Favreau",
        trending_score=92,
        is_new=True
    ),
    Content(
        id="4",
        title="Marvel: The Next Generation",
        description="Yeni nesil kahramanlar, evreni tehdit eden bir düşmana karşı bir araya gelir.",
        type="movie",
        genre=["Aksiyon", "Fantastik"],
        year=2024,
        rating=8.9,
        duration="2sa 35dk",
        platform="disney",
        poster_url="https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        cast=["Florence Pugh", "Jonathan Majors"],
        director="Ryan Coogler",
        trending_score=96,
        is_new=False
    ),
    # HBO Max
    Content(
        id="5",
        title="The Last Emperor",
        description="Bir imparatorluğun son günlerinde, genç bir lider zorlu kararlar vermek zorunda kalır.",
        type="series",
        genre=["Dram", "Tarih"],
        year=2024,
        rating=9.2,
        duration="8 Bölüm",
        platform="hbo",
        poster_url="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        cast=["Rami Malek", "Olivia Colman"],
        director="Miguel Sapochnik",
        trending_score=98,
        is_new=True
    ),
    Content(
        id="6",
        title="Dark Waters",
        description="Bir denizaltı ekibi, okyanusun derinliklerinde gizemli bir keşif yapar.",
        type="series",
        genre=["Gerilim", "Gizem"],
        year=2023,
        rating=8.6,
        duration="10 Bölüm",
        platform="hbo",
        poster_url="https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        cast=["Jason Momoa", "Rebecca Ferguson"],
        director="James Cameron",
        trending_score=91,
        is_new=False
    ),
    # Amazon Prime
    Content(
        id="7",
        title="The Silicon Valley Wars",
        description="Teknoloji devleri arasındaki rekabetin perde arkası.",
        type="series",
        genre=["Dram", "Biyografi"],
        year=2024,
        rating=8.8,
        duration="6 Bölüm",
        platform="prime",
        poster_url="https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        cast=["Christian Bale", "Adam Driver"],
        director="Aaron Sorkin",
        trending_score=89,
        is_new=True
    ),
    Content(
        id="8",
        title="Cosmic Odyssey",
        description="İnsanlığın ilk yıldızlararası yolculuğu başlar.",
        type="movie",
        genre=["Bilim Kurgu", "Macera"],
        year=2024,
        rating=8.5,
        duration="2sa 40dk",
        platform="prime",
        poster_url="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        cast=["Matthew McConaughey", "Jessica Chastain"],
        director="Christopher Nolan",
        trending_score=94,
        is_new=False
    ),
    # Apple TV+
    Content(
        id="9",
        title="Foundation Chronicles",
        description="Galaktik imparatorluğun çöküşü öncesinde bilim adamları geleceği planlar.",
        type="series",
        genre=["Bilim Kurgu", "Dram"],
        year=2024,
        rating=8.7,
        duration="10 Bölüm",
        platform="appletv",
        poster_url="https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        cast=["Jared Harris", "Lee Pace"],
        director="David S. Goyer",
        trending_score=90,
        is_new=True
    ),
    Content(
        id="10",
        title="Severance Season 2",
        description="İş ve özel hayat arasındaki sınırlar tamamen silinir.",
        type="series",
        genre=["Gerilim", "Drama"],
        year=2024,
        rating=9.1,
        duration="9 Bölüm",
        platform="appletv",
        poster_url="https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        cast=["Adam Scott", "Britt Lower"],
        director="Ben Stiller",
        trending_score=97,
        is_new=False
    ),
    # BluTV
    Content(
        id="11",
        title="İstanbul Gece",
        description="İstanbul'un gece hayatının karanlık yüzü.",
        type="series",
        genre=["Suç", "Dram"],
        year=2024,
        rating=8.3,
        duration="8 Bölüm",
        platform="blutv",
        poster_url="https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
        cast=["Haluk Bilginer", "Cansu Dere"],
        director="Çağan Irmak",
        trending_score=86,
        is_new=True
    ),
    Content(
        id="12",
        title="Aşk ve Umut",
        description="Farklı dünyalardan iki insanın aşk hikayesi.",
        type="series",
        genre=["Romantik", "Dram"],
        year=2023,
        rating=7.8,
        duration="12 Bölüm",
        platform="blutv",
        poster_url="https://images.unsplash.com/photo-1518991043280-1da50f6364ae?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
        cast=["Kıvanç Tatlıtuğ", "Beren Saat"],
        director="Ozan Açıktan",
        trending_score=82,
        is_new=False
    ),
    # Mubi
    Content(
        id="13",
        title="The Painter",
        description="Bir ressam, son şaheserini yaratırken hayatının en büyük sırrıyla yüzleşir.",
        type="movie",
        genre=["Dram", "Sanat"],
        year=2024,
        rating=8.9,
        duration="2sa 5dk",
        platform="mubi",
        poster_url="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
        cast=["Joaquin Phoenix", "Saoirse Ronan"],
        director="Paul Thomas Anderson",
        trending_score=87,
        is_new=True
    ),
    # Gain
    Content(
        id="14",
        title="Anadolu Hikayesi",
        description="Anadolu'nun köklü geleneklerini anlatan bir belgesel dizi.",
        type="series",
        genre=["Belgesel", "Kültür"],
        year=2024,
        rating=8.1,
        duration="6 Bölüm",
        platform="gain",
        poster_url="https://images.unsplash.com/photo-1472653816316-3ad6f10a6592?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        cast=["Mehmet Ali Alabora"],
        director="Nuri Bilge Ceylan",
        trending_score=80,
        is_new=True
    ),
    # Exxen
    Content(
        id="15",
        title="Şampiyonlar Ligi: Perde Arkası",
        description="Türk takımlarının Avrupa serüveni.",
        type="series",
        genre=["Spor", "Belgesel"],
        year=2024,
        rating=8.4,
        duration="10 Bölüm",
        platform="exxen",
        poster_url="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        cast=["Acun Ilıcalı"],
        director="Kerem Deren",
        trending_score=85,
        is_new=False
    ),
    # TOD
    Content(
        id="16",
        title="Türkiye'nin Yüzleri",
        description="Türkiye'nin dört bir yanından insanların hikayeleri.",
        type="series",
        genre=["Belgesel", "Yaşam"],
        year=2024,
        rating=7.9,
        duration="8 Bölüm",
        platform="tod",
        poster_url="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        cast=["Serkan Çayoğlu"],
        director="Yavuz Turgul",
        trending_score=78,
        is_new=True
    ),
    # Additional content for variety
    Content(
        id="17",
        title="Code Black",
        description="Bir siber güvenlik uzmanı, dünyayı tehdit eden bir tehdidi durdurmaya çalışır.",
        type="movie",
        genre=["Aksiyon", "Gerilim"],
        year=2024,
        rating=8.2,
        duration="2sa 10dk",
        platform="netflix",
        poster_url="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        cast=["Chris Hemsworth", "Charlize Theron"],
        director="Michael Mann",
        trending_score=84,
        is_new=False
    ),
    Content(
        id="18",
        title="The Comedy Club",
        description="Stand-up komedyenlerinin sahne arkası hikayeleri.",
        type="series",
        genre=["Komedi", "Belgesel"],
        year=2023,
        rating=8.0,
        duration="6 Bölüm",
        platform="hbo",
        poster_url="https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        cast=["Jerry Seinfeld", "Dave Chappelle"],
        director="Judd Apatow",
        trending_score=79,
        is_new=False
    ),
    Content(
        id="19",
        title="Uzay Yolu: Yeni Keşifler",
        description="Federasyonun bilinmeyen galaksilere yolculuğu.",
        type="series",
        genre=["Bilim Kurgu", "Macera"],
        year=2024,
        rating=8.6,
        duration="12 Bölüm",
        platform="prime",
        poster_url="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        cast=["Sonequa Martin-Green", "Doug Jones"],
        director="Alex Kurtzman",
        trending_score=88,
        is_new=True
    ),
    Content(
        id="20",
        title="The Final Heist",
        description="Emekli hırsızlar son bir iş için bir araya gelir.",
        type="movie",
        genre=["Aksiyon", "Suç"],
        year=2023,
        rating=7.7,
        duration="2sa 20dk",
        platform="disney",
        poster_url="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800",
        video_url="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        cast=["Brad Pitt", "George Clooney"],
        director="Steven Soderbergh",
        trending_score=81,
        is_new=False
    ),
]


def get_all_platforms():
    return [p.model_dump() for p in PLATFORMS]


def get_all_contents():
    return [c.model_dump() for c in MOCK_CONTENTS]


def get_content_by_platform(platform_id: str):
    return [c.model_dump() for c in MOCK_CONTENTS if c.platform == platform_id]


def get_top_content(content_type: str = None, limit: int = 10):
    filtered = MOCK_CONTENTS
    if content_type:
        filtered = [c for c in filtered if c.type == content_type]
    sorted_content = sorted(filtered, key=lambda x: x.trending_score, reverse=True)
    return [c.model_dump() for c in sorted_content[:limit]]


def get_content_by_genre(genre: str):
    return [c.model_dump() for c in MOCK_CONTENTS if genre in c.genre]


def get_new_content():
    return [c.model_dump() for c in MOCK_CONTENTS if c.is_new]


def get_content_by_id(content_id: str):
    for c in MOCK_CONTENTS:
        if c.id == content_id:
            return c.model_dump()
    return None


def search_content(query: str):
    query_lower = query.lower()
    results = []
    for c in MOCK_CONTENTS:
        if (query_lower in c.title.lower() or 
            query_lower in c.description.lower() or
            any(query_lower in g.lower() for g in c.genre)):
            results.append(c.model_dump())
    return results