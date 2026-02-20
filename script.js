function searchTable() {
    let input = document.getElementById("searchInput");
    let filter = input.value.toUpperCase();
    let table = document.getElementById("employeeTable");
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {
        let td = tr[i].getElementsByTagName("td")[1];
        if (td) {
            let txtValue = td.textContent || td.innerText;
            tr[i].style.display =
                txtValue.toUpperCase().indexOf(filter) > -1 ? "" : "none";
        }
    }

    updateVisibleCount();
}

function filterDepartment() {
    let select = document.getElementById("deptFilter");
    let filter = select.value;
    let table = document.getElementById("employeeTable");
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {
        let td = tr[i].getElementsByTagName("td")[2];
        if (td) {
            let txtValue = td.textContent || td.innerText;
            tr[i].style.display =
                (filter === "" || txtValue === filter) ? "" : "none";
        }
    }

    updateVisibleCount();
}

function updateVisibleCount() {
    let rows = document.querySelectorAll("#employeeTable tr");
    let visible = 0;

    for (let i = 1; i < rows.length; i++) {
        if (rows[i].style.display !== "none") {
            visible++;
        }
    }

    document.getElementById("employeeCount").innerText = visible;
}