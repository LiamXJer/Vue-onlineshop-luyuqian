<template>
    <div class="userLayout">
        <h2 class="user-title">用户中心</h2>
        <aside class="asideBar">
            <router-link to="/use/orders">用户订单</router-link>
            <router-link to="/use/profile">用户档案</router-link>
        </aside>
        <div class="content">
        <router-view/>
        </div>
    </div>
</template>
<script setup lang="ts">
</script>
<style scoped>
.asideBar{
    display: flex;
    gap: 0;
    height: auto;
}
.content{
    grid-template-columns: 1fr;
}

</style>