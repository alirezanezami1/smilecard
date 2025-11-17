export default {
    mounted(el) {
      el.innerHTML = el.innerHTML.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
    },
    updated(el) {
      el.innerHTML = el.innerHTML.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
    }
  }
  