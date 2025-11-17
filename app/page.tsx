import Text from "./(components)/Text";

export default function Home() {
  return (
    <div className="h-full">
      <main className="min-h-screen h-full">
        <div className="h-full flex justify-between w-full bg-navbar-bg p-4 border-b-[1px] border-gray-700/20">
          <span>
            <Text variant="h3">TheBeyondLabs</Text>
          </span>
        </div>
        <div className="h-full flex flex-col  bg-body-color">
          <div className="flex p-8 justify-center bg-white">
            <div className="flex justify-center items-center flex-col  rounded-2xl gradient-background  w-full h-[768px]">
              <Text variant="h1" classname="p-8 text-9xl!" color="white">
                The Beyond Labs
              </Text>
              <Text variant="body" classname="text-2xl!" color="white">
                Building the beyond!
              </Text>
            </div>
          </div>
          <div className="p-4 md:px-16 flex flex-col  mt-10">
            <div className=" flex flex-col gap-6 w-full my-16">
              <Text variant="h1" color="white" className="text-9xl!">
                Services
              </Text>
              <div className="flex gap-4 overflow-x-auto max-w-screen no-scrollbar">
                {Array(6)
                  .fill("")
                  .map((_, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-2xl min-w-[320px] min-h-[320px] w-[320px] h-[320px] flex items-center justify-center shadow-lg mx-4"
                    >
                      <Text variant="h3" color="black" className="text-2xl">
                        Service {index + 1}
                      </Text>
                    </div>
                  ))}
              </div>
            </div>
            <div className="flex max-w-[80vw] flex-col gap-6 w-full my-16">
              <Text variant="h1" color="white" className="text-9xl!">
                Who are we ?
              </Text>
              <Text
                variant="body"
                color="white"
                className="px-4 md:px-16 text-2xl!"
              >
                We at The Beyond Labs offer both service-based engagements and
                product-based solutions — providing custom engineering,
                consulting, and scalable products that solve real-world problems
                in software solutions. Developing groundbreaking solutions that
                transform industries and improve lives. With a team of visionary
                thinkers and skilled engineers, we are committed to creating a
                future where technology enhances human potential and drives
                progress.
              </Text>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-footer-bg">
        <div className="p-4 pt-10 md:px-16 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="h-[468px] bg-body-color w-full rounded-2xl flex flex-col justify-center items-center p-8"></div>
          <div className="flex flex-col gap-6 h-full w-full">
            <div className="h-[220px] bg-body-color w-full rounded-2xl flex flex-col justify-center items-center p-8"></div>
            <div className="h-[220px] bg-body-color w-full rounded-2xl flex flex-col justify-center items-center p-8"></div>
          </div>
        </div>
        <div className="p-4 flex w-full justify-center  border-t-[1px] border-gray-700/20 mt-4">
          <Text variant="small" className="text-body-color!">
            © 2025 TheBeyondLabs. All rights reserved.
          </Text>
        </div>
      </footer>
    </div>
  );
}
