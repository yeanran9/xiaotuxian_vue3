import { getBannerAPI } from '@/apis/home';
import { onMounted, ref } from 'vue';

export function getBanner() {
    const bannerList = ref([]);
    const getBanner = async () => {
        const res = await getBannerAPI({
            distributionSite: '2'
        });
        // console.log(res);
        bannerList.value = res.data.result;
    }

    onMounted(() => {
        getBanner();
    })

    return {bannerList}
}