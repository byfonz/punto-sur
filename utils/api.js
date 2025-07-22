const API_URL = process.env.NEXT_STRAPI_URL || 'http://localhost:1337';
const API_TOKEN = process.env.NEXT_STRAPI_API_TOKEN;

//Get Navs
export async function getNav(project) {
    const url = `https://quantum-web-production.up.railway.app/api/navs?filters[$eq]=${project}&populate=*`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer 08740c99b8b198d2d08892d550cca57ba1e76bb8d3c89c252ed6367c8199fc85ca499faf4159602fc5e06a152cde1df9ebde78fc470be661b53ff6298b0b5b001524b40921114a9219fd1f50bc194e1359ca2f690fc341bafcf81ce815d87d483202c5af4f1d1f24943e74cf58d7253b1e4c31139055695ea7c865c9b3cf6ec0',
                'Content-Type': 'application/json',
            }
        });

        const data = await response.json();
        return data?.data?.[0] || null;
    } catch (error) {
        throw new Error(`Unable to fetch data from Navs.`);
    }
};

//Get Footers
export async function getFooter(project) {
    const url = `https://quantum-web-production.up.railway.app/api/footers?filters[project][$eq]=${project}&populate=*`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer 08740c99b8b198d2d08892d550cca57ba1e76bb8d3c89c252ed6367c8199fc85ca499faf4159602fc5e06a152cde1df9ebde78fc470be661b53ff6298b0b5b001524b40921114a9219fd1f50bc194e1359ca2f690fc341bafcf81ce815d87d483202c5af4f1d1f24943e74cf58d7253b1e4c31139055695ea7c865c9b3cf6ec0',
                'Content-Type': 'application/json',
            }
        });

        const data = await response.json();
        return data?.data?.[0] || null;
    } catch (error) {
        throw new Error(`Unable to fetch data from Footer.`);
    }
};

//Get Media
export async function getMedia(endpoint,fileName) {
    const url = `https://quantum-web-production.up.railway.app/api/upload/files/${fileName}`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer 08740c99b8b198d2d08892d550cca57ba1e76bb8d3c89c252ed6367c8199fc85ca499faf4159602fc5e06a152cde1df9ebde78fc470be661b53ff6298b0b5b001524b40921114a9219fd1f50bc194e1359ca2f690fc341bafcf81ce815d87d483202c5af4f1d1f24943e74cf58d7253b1e4c31139055695ea7c865c9b3cf6ec0',
                'Content-Type': 'application/json',
            }
        });

        const data = await response.json();
        return data?.data?.[0] || null;
    } catch (error) {
        throw new Error(`Unable to fetch data from ${endpoint}.`);
    }
}

//Get Single Page
export async function getPageData(endpoint, slug, project) {
    const url = `https://quantum-web-production.up.railway.app/api/${endpoint}?filters[slug][$eq]=${slug}&filters[project][$eq]=${project}&populate[sections][populate]=*`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer 08740c99b8b198d2d08892d550cca57ba1e76bb8d3c89c252ed6367c8199fc85ca499faf4159602fc5e06a152cde1df9ebde78fc470be661b53ff6298b0b5b001524b40921114a9219fd1f50bc194e1359ca2f690fc341bafcf81ce815d87d483202c5af4f1d1f24943e74cf58d7253b1e4c31139055695ea7c865c9b3cf6ec0',
                'Content-Type': 'application/json',
            }
        });

        const data = await response.json();
        return data?.data?.[0] || null;
    } catch (error) {
        throw new Error(`Unable to fetch data from ${endpoint}.`);
    }
};


//Get Products Data
export async function getProducts(slug) {
    const url = `https://quantum-web-production.up.railway.app/api/products?filters[slug][$eq]=${slug}&populate[sections][populate]&populate[details][populate]&populate[price][populate]=*`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer 08740c99b8b198d2d08892d550cca57ba1e76bb8d3c89c252ed6367c8199fc85ca499faf4159602fc5e06a152cde1df9ebde78fc470be661b53ff6298b0b5b001524b40921114a9219fd1f50bc194e1359ca2f690fc341bafcf81ce815d87d483202c5af4f1d1f24943e74cf58d7253b1e4c31139055695ea7c865c9b3cf6ec0',
                'Content-Type': 'application/json',
            },
        });

        const data = await response.json();
        return data?.data?.[0] || null;
    } catch (error) {
         throw new Error(`Unable to fetch data from ${endpoint}.`);
    }
}



//Get Blogs Data
export async function getBlogs(slug) {
    const url = `https://quantum-web-production.up.railway.app/api/blogs?filters[slug][$eq]=${slug}&populate[sections]=*`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer 08740c99b8b198d2d08892d550cca57ba1e76bb8d3c89c252ed6367c8199fc85ca499faf4159602fc5e06a152cde1df9ebde78fc470be661b53ff6298b0b5b001524b40921114a9219fd1f50bc194e1359ca2f690fc341bafcf81ce815d87d483202c5af4f1d1f24943e74cf58d7253b1e4c31139055695ea7c865c9b3cf6ec0',
                'Content-Type': 'application/json',
            },
        });

        const data = await response.json();
        return data?.data?.[0] || null;
    } catch (error) {
         throw new Error(`Unable to fetch data from ${endpoint}.`);
    }
}