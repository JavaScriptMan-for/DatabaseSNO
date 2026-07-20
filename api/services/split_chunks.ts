
export default function SplitChunks<T>(array: T[], chunkSize: number = 10): T[][] {
    const splited_arrays: T[][] = []

    for(let i = 0; i < array.length; i += chunkSize) {
        splited_arrays.push(array.slice(i, i + chunkSize))
    }

    return splited_arrays;
}