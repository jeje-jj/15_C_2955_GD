function kirimDataServer(npm, kelas, isSuccess) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isSuccess) {
                resolve(`[${kelas} - ${npm}] Data berhasil dikirm ke server!`);
            } else {
                reject(new Error("Koneksi  jaringan terputus!"));
            }
        }, 500);
    });
}

async function prosesSinkronisasi(npm, kelas, isSuccess) {
    try {
        const hasil = await kirimDataServer(npm, kelas, isSuccess);
        console.log(hasil);
    } catch (error) {
        console.log(`[${kelas} - ${npm}] Log Developer: ` + error.message);
        throw error;
    } finally {
        console.log(
            `[${kelas} - ${npm}] [FINALLY] Menutup koneksi soket danmerilis memori...`
        );
    }
}

async function jalankanAplikasi() {
    const npm = "241712955";
    const kelas = "Kelas C";

    try {
        await prosesSinkronisasi(npm, kelas, false);
    } catch (error) {
        console.log(
            `[${kelas} - ${npm}] Global Handler menangkap re-throw: ` + error.message
        );
    }

    await prosesSinkronisasi(npm, kelas, true);
}

jalankanAplikasi();