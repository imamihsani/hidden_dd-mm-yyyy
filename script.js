<input type="date" class="tanggal-input">

//fungsi bikin dd/mm/yyyy diilangin kalau gaada isinya
    $(document).ready(function () {
        $('.tanggal-input').on('input change blur focus', function () {
            if (this.value.length === 10) {
                $(this).css('color', 'black');
            } else if (this === document.activeElement) {
                $(this).css('color', '#999'); 
            } else {
                $(this).css('color', 'transparent');
            }
        }).trigger('change');
    });
